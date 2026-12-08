(function (root) {
  'use strict';

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function normalizePhoneDigits(raw) {
    return String(raw || '').replace(/\D/g, '');
  }

  function formatFullPhone(countryCode, phone) {
    var trimmedCode = String(countryCode || '').trim();
    var cleanCode = trimmedCode.indexOf('+') === 0
      ? trimmedCode
      : '+' + trimmedCode.replace(/\D/g, '');
    var cleanPhone = String(phone || '').trim().replace(/\s+/g, ' ');
    return (cleanCode + ' ' + cleanPhone).trim();
  }

  function validateAgentInquiry(data, errorMessages) {
    var errors = {};

    if (String(data.fullName || '').trim().length < 2) {
      errors.fullName = errorMessages.fullName;
    }

    if (!EMAIL_PATTERN.test(String(data.email || '').trim())) {
      errors.email = errorMessages.email;
    }

    var digits = normalizePhoneDigits(data.phone);
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = errorMessages.phone;
    }

    if (String(data.country || '').trim().length < 2) {
      errors.country = errorMessages.country;
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  function formatInquiryPlainText(data, lang) {
    var fullPhone = formatFullPhone(data.countryCode, data.phone);
    if (lang === 'es') {
      return [
        'Consulta de Venta Privada — Finca Bello Horizonte',
        '--------------------------------------------------',
        'Nombre completo: ' + String(data.fullName || '').trim(),
        'Correo electrónico: ' + String(data.email || '').trim(),
        'Teléfono: ' + fullPhone,
        'País: ' + String(data.country || '').trim(),
        '',
        'Por favor compartir el dossier de la propiedad y disponibilidad para una visita privada.',
      ].join('\n');
    }

    return [
      'Private Sale Inquiry — Finca Bello Horizonte',
      '--------------------------------------------------',
      'Full Name: ' + String(data.fullName || '').trim(),
      'Email: ' + String(data.email || '').trim(),
      'Phone: ' + fullPhone,
      'Country: ' + String(data.country || '').trim(),
      '',
      'Please share the estate dossier, pricing details, and private viewing availability.',
    ].join('\n');
  }

  function buildAgentMailtoUrl(data, recipientEmail, lang) {
    var name = String(data.fullName || '').trim();
    var subject = lang === 'es'
      ? 'Consulta de Compra — Finca Bello Horizonte (' + name + ')'
      : 'Property Inquiry — Finca Bello Horizonte (' + name + ')';
    var body = formatInquiryPlainText(data, lang);
    return (
      'mailto:' +
      encodeURIComponent(recipientEmail) +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
    );
  }

  function buildFormSubmitAjaxUrl(recipientEmail) {
    return 'https://formsubmit.co/ajax/' + encodeURIComponent(String(recipientEmail || '').trim());
  }

  function buildFormSubmitPayload(data, lang) {
    var name = String(data.fullName || '').trim();
    var email = String(data.email || '').trim();
    var fullPhone = formatFullPhone(data.countryCode, data.phone);
    var country = String(data.country || '').trim();

    return {
      _subject:
        lang === 'es'
          ? 'Consulta de Compra — Finca Bello Horizonte (' + name + ')'
          : 'Property Inquiry — Finca Bello Horizonte (' + name + ')',
      _template: 'table',
      _captcha: 'false',
      _replyto: email,
      _honey: '',
      Property: 'Finca Bello Horizonte',
      'Full Name': name,
      Email: email,
      Phone: fullPhone,
      Country: country,
      Language: lang === 'es' ? 'Español' : 'English',
    };
  }

  function buildWhatsAppUrl(target, message) {
    var trimmed = String(target || '').trim();
    var identifier =
      trimmed.indexOf('@') === 0 || /[a-zA-Z]/.test(trimmed)
        ? trimmed.replace(/^@+/, '').replace(/[^a-zA-Z0-9._-]/g, '')
        : normalizePhoneDigits(trimmed);
    return 'https://wa.me/' + identifier + '?text=' + encodeURIComponent(message || '');
  }

  function wrapGalleryIndex(current, delta, total) {
    if (total <= 0) return 0;
    return (((current + delta) % total) + total) % total;
  }

  function buildVimeoBackgroundEmbedUrl(videoId) {
    var cleanId = String(videoId || '').replace(/\D/g, '');
    var params = new URLSearchParams({
      background: '1',
      autoplay: '1',
      loop: '1',
      muted: '1',
      autopause: '0',
      controls: '0',
      playsinline: '1',
      title: '0',
      byline: '0',
      portrait: '0',
      badge: '0',
      dnt: '1',
      api: '1',
    });
    return 'https://player.vimeo.com/video/' + cleanId + '?' + params.toString();
  }

  function buildVimeoPlayerEmbedUrl(videoId, options) {
    var cleanId = String(videoId || '').replace(/\D/g, '');
    var params = new URLSearchParams({
      title: '0',
      byline: '0',
      portrait: '0',
      badge: '0',
      autopause: '0',
      dnt: '1',
      playsinline: '1',
    });
    if (options && options.autoplay) {
      params.set('autoplay', '1');
    }
    return 'https://player.vimeo.com/video/' + cleanId + '?' + params.toString();
  }

  function parseVimeoPlayerEvent(raw) {
    try {
      var parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (parsed && typeof parsed === 'object' && typeof parsed.event === 'string') {
        return parsed.event;
      }
      return null;
    } catch (_err) {
      return null;
    }
  }

  function formatVideoDuration(totalSeconds) {
    var safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    var minutes = Math.floor(safe / 60);
    var seconds = safe % 60;
    return minutes + ':' + (seconds < 10 ? '0' + seconds : String(seconds));
  }

  function getAirbnbGridSpan(index) {
    return index % 3 === 0 ? 'full' : 'half';
  }

  var api = {
    normalizePhoneDigits: normalizePhoneDigits,
    formatFullPhone: formatFullPhone,
    validateAgentInquiry: validateAgentInquiry,
    formatInquiryPlainText: formatInquiryPlainText,
    buildAgentMailtoUrl: buildAgentMailtoUrl,
    buildFormSubmitAjaxUrl: buildFormSubmitAjaxUrl,
    buildFormSubmitPayload: buildFormSubmitPayload,
    buildWhatsAppUrl: buildWhatsAppUrl,
    wrapGalleryIndex: wrapGalleryIndex,
    buildVimeoBackgroundEmbedUrl: buildVimeoBackgroundEmbedUrl,
    buildVimeoPlayerEmbedUrl: buildVimeoPlayerEmbedUrl,
    parseVimeoPlayerEvent: parseVimeoPlayerEvent,
    formatVideoDuration: formatVideoDuration,
    getAirbnbGridSpan: getAirbnbGridSpan,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.FincaLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
