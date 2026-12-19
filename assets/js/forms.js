/**
 * Admission enquiry form validation and WhatsApp draft handoff.
 * No fake backend submission is performed: users review and send the draft
 * directly inside WhatsApp.
 */
import { SITE_CONFIG } from '../../config/site.config.js';
import { $, $$ } from './accessibility.js';

function cleanMobileNumber(raw) {
  return raw.replace(/[\s()-]/g, '').replace(/^(?:\+?91|0)(?=[6-9]\d{9}$)/, '');
}

function getFieldError(field) {
  const value = field.value.trim();

  if (field.name === 'student' && (!/\p{L}/u.test(value) || value.length < 2)) {
    return 'Enter the student’s full name.';
  }

  if (field.name === 'mobile' && !/^[6-9]\d{9}$/.test(cleanMobileNumber(value))) {
    return 'Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.';
  }

  if (
    field.name === 'email' &&
    value &&
    (field.validity.typeMismatch || !/^.+@[^\s]+\.[^\s]+$/.test(value))
  ) {
    return 'Check your email address.';
  }

  if (field.name === 'program' && !value) {
    return 'Choose a program or General Enquiry.';
  }

  if (field.name === 'consent' && !field.checked) {
    return 'Please agree before sharing your details.';
  }

  return '';
}

function validateField(field) {
  const error = getFieldError(field);
  const label = field.closest('label');
  if (!label) return !error;

  $('.error', label)?.remove();
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');

  if (!error) return true;

  const note = document.createElement('span');
  note.id = `error-${field.name}`;
  note.className = 'error';
  note.textContent = error;
  label.append(note);
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', note.id);
  return false;
}

export function initForms() {
  const form = $('form');
  if (!form) return;

  const fields = form.elements;
  const status = $('.status', form);

  // Pre-select program when clicking "Enquire now" inside a program card.
  $$('[data-program]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      const idx = Number(anchor.dataset.program);
      if (Number.isInteger(idx) && fields.program) {
        fields.program.selectedIndex = idx + 1;
        fields.program.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });

  ['input', 'change'].forEach((eventName) => {
    form.addEventListener(eventName, (event) => {
      if (status) status.replaceChildren();
      if (event.target.hasAttribute?.('aria-invalid')) {
        validateField(event.target);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = $$('input, select, textarea', form).filter(
      (field) => !validateField(field),
    );

    if (invalid.length) {
      if (status) status.textContent = 'Check the highlighted fields to continue.';
      invalid[0].focus();
      return;
    }

    const val = (name) => fields.namedItem(name)?.value.trim() || '';
    const lines = [
      `Hello ${SITE_CONFIG.brandName},`,
      '',
      `I would like to enquire about admission for ${SITE_CONFIG.session}.`,
      '',
      `Student name: ${val('student')}`,
      val('parent') && `Parent or guardian: ${val('parent')}`,
      `Mobile number: +91 ${cleanMobileNumber(val('mobile'))}`,
      val('email') && `Email: ${val('email')}`,
      `Interested program: ${val('program')}`,
      val('message') && `Message: ${val('message')}`,
    ].filter((line) => line !== false && line !== null && line !== undefined);

    const message = `${lines.join('\n')}\n\nPlease share the next steps for admission.`;
    const whatsappUrl = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;

    if (status) {
      const reopenLink = document.createElement('a');
      reopenLink.href = whatsappUrl;
      reopenLink.rel = 'noopener noreferrer';
      reopenLink.target = '_blank';
      reopenLink.textContent = 'Reopen WhatsApp';
      status.replaceChildren(
        'Draft prepared. Tap Send in WhatsApp to share it. ',
        reopenLink,
      );
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}
