import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAgentMailtoUrl,
  buildVimeoBackgroundEmbedUrl,
  buildVimeoPlayerEmbedUrl,
  buildWhatsAppUrl,
  formatFullPhone,
  formatVideoDuration,
  getAirbnbGridSpan,
  parseVimeoPlayerEvent,
  validateAgentInquiry,
  wrapGalleryIndex,
} from './inquiry';
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from '../data/galleryMedia';

const ERROR_MESSAGES = {
  fullName: 'Name required',
  email: 'Valid email required',
  phone: 'Valid phone required',
  country: 'Country required',
};

test('validateAgentInquiry rejects empty submission with all four field errors', () => {
  const result = validateAgentInquiry(
    { fullName: '', email: '', countryCode: '+57', phone: '', country: '' },
    ERROR_MESSAGES
  );
  assert.equal(result.valid, false);
  assert.equal(result.errors.fullName, ERROR_MESSAGES.fullName);
  assert.equal(result.errors.email, ERROR_MESSAGES.email);
  assert.equal(result.errors.phone, ERROR_MESSAGES.phone);
  assert.equal(result.errors.country, ERROR_MESSAGES.country);
});

test('validateAgentInquiry rejects malformed email and too-short phone numbers', () => {
  const result = validateAgentInquiry(
    {
      fullName: 'Camila Restrepo',
      email: 'camila-at-domain',
      countryCode: '+57',
      phone: '12345',
      country: 'Colombia',
    },
    ERROR_MESSAGES
  );
  assert.equal(result.valid, false);
  assert.equal(result.errors.fullName, undefined);
  assert.equal(result.errors.email, ERROR_MESSAGES.email);
  assert.equal(result.errors.phone, ERROR_MESSAGES.phone);
  assert.equal(result.errors.country, undefined);
});

test('validateAgentInquiry accepts complete valid form data', () => {
  const result = validateAgentInquiry(
    {
      fullName: 'Camila Restrepo',
      email: 'camila@example.com',
      countryCode: '+57',
      phone: '300 555 0194',
      country: 'Colombia',
    },
    ERROR_MESSAGES
  );
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('formatFullPhone normalizes country code prefix and spacing', () => {
  assert.equal(formatFullPhone('+57', '300  555 0194'), '+57 300 555 0194');
  assert.equal(formatFullPhone('1', '415-555-0192'), '+1 415-555-0192');
});

test('buildAgentMailtoUrl encodes recipient, subject, and form fields cleanly', () => {
  const url = buildAgentMailtoUrl(
    {
      fullName: 'Mateo Vélez',
      email: 'mateo@example.com',
      countryCode: '+57',
      phone: '312 444 9876',
      country: 'Colombia',
    },
    'tatanvelez87@hotmail.com',
    'es'
  );
  assert.ok(url.startsWith('mailto:tatanvelez87%40hotmail.com?subject='));
  assert.ok(url.includes(encodeURIComponent('Mateo Vélez')));
  assert.ok(url.includes(encodeURIComponent('+57 312 444 9876')));
  assert.ok(url.includes(encodeURIComponent('Finca Bello Horizonte')));
});

test('buildWhatsAppUrl supports both phone numbers and @username handles', () => {
  const phoneUrl = buildWhatsAppUrl('+57 (300) 555-0194', 'Hello Finca Bello Horizonte');
  assert.equal(
    phoneUrl,
    'https://wa.me/573005550194?text=Hello%20Finca%20Bello%20Horizonte'
  );

  const handleUrl = buildWhatsAppUrl('@tatanvelez', 'Hello Finca Bello Horizonte');
  assert.equal(
    handleUrl,
    'https://wa.me/tatanvelez?text=Hello%20Finca%20Bello%20Horizonte'
  );
});

test('wrapGalleryIndex wraps forward and backward across gallery bounds', () => {
  assert.equal(wrapGalleryIndex(0, -1, 6), 5);
  assert.equal(wrapGalleryIndex(5, 1, 6), 0);
  assert.equal(wrapGalleryIndex(2, 1, 6), 3);
  assert.equal(wrapGalleryIndex(0, 1, 0), 0);
});

test('buildVimeoBackgroundEmbedUrl produces autoplay muted loop player URL', () => {
  const url = buildVimeoBackgroundEmbedUrl('1253434967');
  assert.ok(url.startsWith('https://player.vimeo.com/video/1253434967?'));
  assert.ok(url.includes('background=1'));
  assert.ok(url.includes('autoplay=1'));
  assert.ok(url.includes('loop=1'));
  assert.ok(url.includes('muted=1'));
  assert.ok(url.includes('api=1'));
});

test('parseVimeoPlayerEvent extracts valid Vimeo player events and ignores malformed payloads', () => {
  assert.equal(parseVimeoPlayerEvent('{"event":"ready"}'), 'ready');
  assert.equal(parseVimeoPlayerEvent({ event: 'play' }), 'play');
  assert.equal(parseVimeoPlayerEvent('not-json'), null);
  assert.equal(parseVimeoPlayerEvent({ foo: 'bar' }), null);
});

test('buildVimeoPlayerEmbedUrl creates clean interactive Vimeo iframe URLs', () => {
  const url = buildVimeoPlayerEmbedUrl('1253437767', { autoplay: true });
  assert.ok(url.startsWith('https://player.vimeo.com/video/1253437767?'));
  assert.ok(url.includes('autoplay=1'));
  assert.ok(url.includes('dnt=1'));
  assert.ok(!url.includes('background=1'));
});

test('formatVideoDuration formats seconds as m:ss', () => {
  assert.equal(formatVideoDuration(31), '0:31');
  assert.equal(formatVideoDuration(5), '0:05');
  assert.equal(formatVideoDuration(125), '2:05');
});

test('getAirbnbGridSpan alternates 1 full-width and 2 half-width slots', () => {
  assert.equal(getAirbnbGridSpan(0), 'full');
  assert.equal(getAirbnbGridSpan(1), 'half');
  assert.equal(getAirbnbGridSpan(2), 'half');
  assert.equal(getAirbnbGridSpan(3), 'full');
});

test('galleryMedia provides 30 photo slots and 7 Vimeo videos with valid numeric IDs', () => {
  assert.equal(GALLERY_PHOTOS.length, 30);
  assert.equal(GALLERY_VIDEOS.length, 7);
  for (const video of GALLERY_VIDEOS) {
    assert.match(video.vimeoId, /^\d+$/);
  }
});

