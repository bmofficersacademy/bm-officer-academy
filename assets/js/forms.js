/**
 * Admission enquiry form validation, honeypot spam guard, URL query pre-selection,
 * optional configurable backend endpoint, and transparent WhatsApp draft handoff.
 * No fake server submission is performed.
 */
import { SITE_CONFIG } from '../../config/site.config.js';
import { $, $$ } from './accessibility.js';

const SLUG_TO_OPTION = {
  'nda-coaching': 'NDA',
  nda: 'NDA',
  'cds-coaching': 'CDS',
  cds: 'CDS',
  'rms-coaching': 'RMS',
  rms: 'RMS',
  'sainik-school-coaching': 'Sainik School',
  'sainik-school': 'Sainik School',
  'schooling-defence-coaching': 'Schooling + Defence Coaching',
  schooling: 'Schooling + Defence Coaching',
};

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
  const forms = $$('[data-enquiry-form]');
  if (!forms.length) return;

  // Support `?program=...` pre-selection on /admissions/
  const params = new URLSearchParams(window.location.search);
  const requestedProgram = (params.get('program') || '').toLowerCase();
  const mappedOption = SLUG_TO_OPTION[requestedProgram];

  forms.forEach((form) => {
    const fields = form.elements;
    const status = $('.status', form);

    if (mappedOption && fields.program) {
      const opt = Array.from(fields.program.options).find((o) => o.value === mappedOption);
      if (opt) fields.program.value = mappedOption;
    }

    // Pre-select program when clicking "Enquire now" inside a homepage program card.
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

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      // Silent honeypot check for automated spam bots
      const hp = fields.namedItem('website')?.value?.trim();
      if (hp) return;

      const invalid = $$('input, select, textarea', form).filter(
        (field) => field.name !== 'website' && !validateField(field),
      );

      if (invalid.length) {
        if (status) status.textContent = 'Check the highlighted fields to continue.';
        invalid[0].focus();
        return;
      }

      const val = (name) => fields.namedItem(name)?.value?.trim() || '';
      const payload = {
        student: val('student'),
        parent: val('parent'),
        mobile: `+91 ${cleanMobileNumber(val('mobile'))}`,
        email: val('email'),
        city: val('city'),
        qualification: val('qualification'),
        program: val('program'),
        message: val('message'),
        session: SITE_CONFIG.session,
      };

      // Optional future backend endpoint (disabled by default: null)
      if (SITE_CONFIG.enquiryEndpoint) {
        if (status) status.textContent = 'Sending enquiry...';
        try {
          const res = await fetch(SITE_CONFIG.enquiryEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Submission failed');
          if (status) status.textContent = 'Enquiry received. Our admissions team will contact you soon.';
          form.reset();
        } catch {
          if (status) {
            status.textContent =
              'Could not submit automatically. Please call +91 8679643130 or use WhatsApp directly.';
          }
        }
        return;
      }

      const lines = [
        `Hello ${SITE_CONFIG.brandName},`,
        '',
        `I would like to enquire about admission for ${SITE_CONFIG.session}.`,
        '',
        `Student name: ${payload.student}`,
        payload.parent && `Parent or guardian: ${payload.parent}`,
        `Mobile number: ${payload.mobile}`,
        payload.email && `Email: ${payload.email}`,
        payload.city && `City / town: ${payload.city}`,
        payload.qualification && `Current class / degree: ${payload.qualification}`,
        `Interested program: ${payload.program}`,
        payload.message && `Message: ${payload.message}`,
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
          'Draft prepared. Review your message and tap Send in WhatsApp to share it. ',
          reopenLink,
        );
      }

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  });
}
