import { processContactInquiry } from '../server/contactHandler.mjs';

/**
 * Production Vercel Serverless Function (POST /api/contact).
 * Automatically uses WEB3FORMS_ACCESS_KEY, RESEND_API_KEY, or FormSubmit relay.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, status: 'error', message: 'Method not allowed' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const result = await processContactInquiry(body || {}, process.env);
  res.status(result.httpStatus).json(result.data);
}
