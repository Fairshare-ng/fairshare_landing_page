const DEFAULT_TO_EMAIL = 'fairshareng@gmail.com';

async function fetchWithTimeout(url, options, timeoutMs = 45000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Shared server-side handler for FairShare contact inquiries.
 * Supports:
 *   1. Web3Forms (WEB3FORMS_ACCESS_KEY or VITE_WEB3FORMS_KEY) — ~0.7s instant Gmail delivery
 *   2. Resend    (RESEND_API_KEY) — ~0.3s instant Gmail delivery
 *   3. FormSubmit server-side relay (zero-config fallback, avoids browser CORS preflight)
 */
export async function processContactInquiry(body, env = process.env) {
  const fullName = String(body?.fullName || '').trim();
  const phone = String(body?.phone || '').trim();
  const email = String(body?.email || '').trim();
  const role = String(body?.role || 'Property Owner / Landlord').trim();
  const meterChoice = String(body?.meterChoice || 'Recommend for my building').trim();
  const location = String(body?.location || '').trim();
  const unitCount = String(body?.unitCount || '').trim();
  const notes = String(body?.notes || '').trim();
  const honeypot = String(body?._honey || '').trim();

  // Silently accept spam bots caught by honeypot
  if (honeypot) {
    return { httpStatus: 200, data: { ok: true, status: 'sent', provider: 'filtered' } };
  }

  if (!fullName || !phone) {
    return {
      httpStatus: 400,
      data: { ok: false, status: 'error', message: 'Full name and phone number are required.' },
    };
  }

  const toEmail = env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const subject = `New FairShare Inquiry — ${fullName} (${role})`;

  // 1. Web3Forms (fastest zero-backend Gmail relay, ~750ms)
  const web3Key = (env.WEB3FORMS_ACCESS_KEY || env.VITE_WEB3FORMS_KEY || '').trim();
  if (web3Key) {
    try {
      const res = await fetchWithTimeout(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key,
            subject,
            from_name: 'FairShare Website',
            ...(email ? { email, replyto: email } : {}),
            name: fullName,
            role,
            meter_model: meterChoice,
            phone_whatsapp: phone,
            area_location: location || 'Not provided',
            units: unitCount || 'Not specified',
            message: notes || 'No additional notes',
          }),
        },
        15000
      );

      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.success) {
        return { httpStatus: 200, data: { ok: true, status: 'sent', provider: 'web3forms' } };
      }
      return {
        httpStatus: 502,
        data: {
          ok: false,
          status: 'error',
          message:
            json?.message ||
            'We could not deliver your inquiry right now. Please try again or reach us via Mail App / WhatsApp below.',
        },
      };
    } catch (err) {
      return {
        httpStatus: 504,
        data: {
          ok: false,
          status: 'error',
          message:
            err?.name === 'AbortError'
              ? 'Email service timed out. Please retry or message us on WhatsApp.'
              : 'Could not reach Web3Forms right now. Please try WhatsApp or Email below.',
        },
      };
    }
  }

  // 2. Resend API (optional if RESEND_API_KEY is configured)
  const resendKey = (env.RESEND_API_KEY || '').trim();
  if (resendKey) {
    try {
      const html = `
        <h2>New FairShare Website Inquiry</h2>
        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
          <tr><td><strong>Role</strong></td><td>${escapeHtml(role)}</td></tr>
          <tr><td><strong>Meter Model</strong></td><td>${escapeHtml(meterChoice)}</td></tr>
          <tr><td><strong>Full Name</strong></td><td>${escapeHtml(fullName)}</td></tr>
          <tr><td><strong>Phone / WhatsApp</strong></td><td>${escapeHtml(phone)}</td></tr>
          <tr><td><strong>Email</strong></td><td>${escapeHtml(email || 'Not provided')}</td></tr>
          <tr><td><strong>Area / Location</strong></td><td>${escapeHtml(location || 'Not provided')}</td></tr>
          <tr><td><strong>Units</strong></td><td>${escapeHtml(unitCount || 'Not specified')}</td></tr>
          <tr><td><strong>Message</strong></td><td>${escapeHtml(notes || 'No additional notes')}</td></tr>
        </table>
      `;
      const res = await fetchWithTimeout(
        'https://api.resend.com/emails',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: env.RESEND_FROM_EMAIL || 'FairShare Website <onboarding@resend.dev>',
            to: [toEmail],
            ...(email ? { reply_to: email } : {}),
            subject,
            html,
          }),
        },
        15000
      );
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.id) {
        return { httpStatus: 200, data: { ok: true, status: 'sent', provider: 'resend' } };
      }
      return {
        httpStatus: 502,
        data: { ok: false, status: 'error', message: json?.message || 'Resend delivery failed.' },
      };
    } catch {
      return {
        httpStatus: 504,
        data: { ok: false, status: 'error', message: 'Could not reach Resend email service.' },
      };
    }
  }

  // 3. Zero-config FormSubmit server-side relay (no browser CORS preflight)
  const formsubmitEndpoint =
    (env.FORMSUBMIT_ENDPOINT || env.VITE_FORMSUBMIT_ENDPOINT || '').trim() ||
    `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`;

  const params = new URLSearchParams();
  params.set('_subject', subject);
  params.set('_template', 'table');
  params.set('_captcha', 'false');
  params.set('_url', 'https://www.fairshare.ng/contact');
  params.set('Role', role);
  params.set('Meter Model', meterChoice);
  params.set('Full Name', fullName);
  params.set('Phone / WhatsApp', phone);
  params.set('Email', email || 'Not provided');
  params.set('Area / Location', location || 'Not provided');
  params.set('Number of Units', unitCount || 'Not specified');
  params.set('Message', notes || 'No additional notes');
  if (email) {
    params.set('_replyto', email);
  }

  try {
    const res = await fetchWithTimeout(
      formsubmitEndpoint,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
          Origin: 'https://www.fairshare.ng',
          Referer: 'https://www.fairshare.ng/contact',
          'User-Agent': 'FairShare-Landing/1.0',
        },
        body: params.toString(),
      },
      45000
    );

    const text = await res.text();
    let json = {};
    try {
      json = JSON.parse(text);
    } catch {
      json = { message: text.slice(0, 200) };
    }

    const msg = typeof json?.message === 'string' ? json.message : '';
    const isSuccess = res.ok && (json?.success === 'true' || json?.success === true);

    if (isSuccess) {
      return { httpStatus: 200, data: { ok: true, status: 'sent', provider: 'formsubmit' } };
    }

    if (msg.toLowerCase().includes('activat')) {
      return {
        httpStatus: 200,
        data: {
          ok: true,
          status: 'needs_activation',
          provider: 'formsubmit',
          message: msg,
        },
      };
    }

    return {
      httpStatus: 502,
      data: {
        ok: false,
        status: 'error',
        message:
          msg ||
          'We could not deliver your inquiry right now. Please retry or send via Mail App / WhatsApp below.',
      },
    };
  } catch (err) {
    return {
      httpStatus: 504,
      data: {
        ok: false,
        status: 'error',
        message:
          err?.name === 'AbortError'
            ? 'The mail server took too long to respond. Please retry or send via Mail App / WhatsApp below.'
            : 'Could not reach the mail server right now. Please retry or send via Mail App / WhatsApp below.',
      },
    };
  }
}
