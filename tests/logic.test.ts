import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

function loadBrowserScripts() {
  const rootDir = process.cwd();
  const sandbox: Record<string, unknown> = {
    URLSearchParams,
    encodeURIComponent,
    decodeURIComponent,
    Math,
    Number,
    String,
    Object,
    Array,
    JSON,
    RegExp,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  const logicCode = fs.readFileSync(path.join(rootDir, 'assets/js/logic.js'), 'utf8');
  const dataCode = fs.readFileSync(path.join(rootDir, 'assets/js/data.js'), 'utf8');

  vm.runInNewContext(logicCode, sandbox, { filename: 'assets/js/logic.js' });
  vm.runInNewContext(dataCode, sandbox, { filename: 'assets/js/data.js' });

  return {
    logic: sandbox.FincaLogic as Record<string, (...args: any[]) => any>,
    data: sandbox.FINCA_DATA as Record<string, any>,
  };
}

const { logic, data } = loadBrowserScripts();

const sampleErrors = {
  fullName: 'Name required',
  email: 'Valid email required',
  phone: 'Valid phone required',
  country: 'Country required',
};

test('validateAgentInquiry rejects empty and malformed inputs', () => {
  const emptyResult = logic.validateAgentInquiry(
    { fullName: '', email: '', countryCode: '+57', phone: '', country: '' },
    sampleErrors
  );
  assert.equal(emptyResult.valid, false);
  assert.equal(emptyResult.errors.fullName, sampleErrors.fullName);
  assert.equal(emptyResult.errors.email, sampleErrors.email);
  assert.equal(emptyResult.errors.phone, sampleErrors.phone);
  assert.equal(emptyResult.errors.country, sampleErrors.country);

  const invalidEmailAndPhone = logic.validateAgentInquiry(
    { fullName: 'Camila', email: 'not-an-email', countryCode: '+57', phone: '123', country: 'Colombia' },
    sampleErrors
  );
  assert.equal(invalidEmailAndPhone.valid, false);
  assert.equal(invalidEmailAndPhone.errors.email, sampleErrors.email);
  assert.equal(invalidEmailAndPhone.errors.phone, sampleErrors.phone);
  assert.equal(invalidEmailAndPhone.errors.fullName, undefined);
  assert.equal(invalidEmailAndPhone.errors.country, undefined);
});

test('validateAgentInquiry accepts complete inquiry data', () => {
  const result = logic.validateAgentInquiry(
    {
      fullName: 'Camila Restrepo',
      email: 'camila@example.com',
      countryCode: '+57',
      phone: '300 555 0194',
      country: 'Colombia',
    },
    sampleErrors
  );
  assert.equal(result.valid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test('FormSubmit URL and payload helpers construct valid AJAX request fields', () => {
  const url = logic.buildFormSubmitAjaxUrl('tatanvelez87@hotmail.com');
  assert.equal(url, 'https://formsubmit.co/ajax/tatanvelez87%40hotmail.com');

  const payloadEn = logic.buildFormSubmitPayload(
    {
      fullName: 'Camila Restrepo',
      email: 'camila@example.com',
      countryCode: '+57',
      phone: '300 555 0194',
      country: 'Colombia',
    },
    'en'
  );
  assert.equal(payloadEn._template, 'table');
  assert.equal(payloadEn._captcha, 'false');
  assert.equal(payloadEn._replyto, 'camila@example.com');
  assert.equal(payloadEn._subject, 'Property Inquiry — Finca Bello Horizonte (Camila Restrepo)');
  assert.equal(payloadEn['Full Name'], 'Camila Restrepo');
  assert.equal(payloadEn.Phone, '+57 300 555 0194');
  assert.equal(payloadEn.Country, 'Colombia');

  const payloadEs = logic.buildFormSubmitPayload(
    {
      fullName: 'Camila Restrepo',
      email: 'camila@example.com',
      countryCode: '+57',
      phone: '300 555 0194',
      country: 'Colombia',
    },
    'es'
  );
  assert.equal(payloadEs._subject, 'Consulta de Compra — Finca Bello Horizonte (Camila Restrepo)');
  assert.equal(payloadEs.Language, 'Español');
});

test('WhatsApp, mailto, and gallery wrap helpers work cleanly', () => {
  assert.equal(
    logic.buildWhatsAppUrl('@tatanvelez', 'Hello Finca'),
    'https://wa.me/tatanvelez?text=Hello%20Finca'
  );
  const mailto = logic.buildAgentMailtoUrl(
    {
      fullName: 'Alex Reed',
      email: 'alex@example.com',
      countryCode: '+1',
      phone: '555 234 5678',
      country: 'United States',
    },
    'tatanvelez87@hotmail.com',
    'en'
  );
  assert.ok(mailto.startsWith('mailto:tatanvelez87%40hotmail.com?subject='));
  assert.ok(mailto.includes('Alex%20Reed'));

  assert.equal(logic.wrapGalleryIndex(0, -1, 30), 29);
  assert.equal(logic.wrapGalleryIndex(29, 1, 30), 0);
  assert.equal(logic.getAirbnbGridSpan(0), 'full');
  assert.equal(logic.getAirbnbGridSpan(1), 'half');
  assert.equal(logic.getAirbnbGridSpan(2), 'half');
  assert.equal(logic.getAirbnbGridSpan(3), 'full');
});

test('Vimeo embed URL builders, event parser, and duration formatter work properly', () => {
  const bgUrl = logic.buildVimeoBackgroundEmbedUrl('1253434967');
  assert.ok(bgUrl.startsWith('https://player.vimeo.com/video/1253434967?'));
  assert.ok(bgUrl.includes('background=1'));
  assert.ok(bgUrl.includes('muted=1'));

  const playerUrl = logic.buildVimeoPlayerEmbedUrl('1253437767', { autoplay: true });
  assert.ok(playerUrl.startsWith('https://player.vimeo.com/video/1253437767?'));
  assert.ok(playerUrl.includes('autoplay=1'));

  assert.equal(logic.parseVimeoPlayerEvent('{"event":"play"}'), 'play');
  assert.equal(logic.parseVimeoPlayerEvent('invalid-json'), null);
  assert.equal(logic.formatVideoDuration(65), '1:05');
  assert.equal(logic.formatVideoDuration(27), '0:27');
});

test('Static data integrity: 30 photo slots, 7 Vimeo videos, 237 dial codes, and relative local image paths', () => {
  assert.equal(data.SITE_CONFIG.propertyName, 'Finca Bello Horizonte');
  assert.equal(data.SITE_CONFIG.airbnbUrl, 'https://www.airbnb.com/rooms/1664588626550933076');
  assert.equal(data.SITE_CONFIG.instagramUrl, 'https://www.instagram.com/bellohorizonte.sanpedro');
  assert.equal(data.SITE_CONFIG.facebookUrl, 'https://www.facebook.com/profile.php?id=61589067925289');
  assert.equal(data.SITE_CONFIG.agentEmail, 'tatanvelez87@hotmail.com');

  assert.equal(data.GALLERY_PHOTOS.length, 30);
  assert.equal(data.GALLERY_VIDEOS.length, 7);
  assert.equal(data.COUNTRY_DIAL_CODES.length, 237);

  const activePhotos = data.GALLERY_PHOTOS.filter((p: any) => Boolean(p.src));
  assert.equal(activePhotos.length, 6);
  for (const photo of activePhotos) {
    assert.ok(photo.src.startsWith('./src/assets/images/'), `Expected relative path: ${photo.src}`);
    const fullPath = path.join(process.cwd(), photo.src.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(fullPath), `Missing image asset: ${fullPath}`);
  }
  assert.ok(fs.existsSync(path.join(process.cwd(), 'assets/css/styles.css')), 'Missing static CSS file');
  assert.ok(fs.existsSync(path.join(process.cwd(), 'favicon.svg')), 'Missing root favicon.svg');
});
