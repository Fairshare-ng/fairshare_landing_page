import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { RailSection, SectionKicker } from '../components/BrandMark';

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '';
const FORMSUBMIT_ENDPOINT =
  (import.meta.env.VITE_FORMSUBMIT_ENDPOINT as string | undefined)?.trim() ||
  `https://formsubmit.co/ajax/${COMPANY_INFO.email}`;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialMeter = searchParams.get('meter') || '';

  const [role, setRole] = useState('Property Owner / Landlord');
  const [meterChoice, setMeterChoice] = useState(
    initialMeter === 'em114070'
      ? 'FairShare EM114070 (4G LTE)'
      : initialMeter === 'em114084-01'
      ? 'FairShare EM114084-01 (WiFi)'
      : 'Recommend for my building'
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [unitCount, setUnitCount] = useState('8');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sent' | 'needs_activation'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const plainSummary = [
    `Role: ${role}`,
    `Meter Model: ${meterChoice}`,
    `Full Name: ${fullName || 'Not provided'}`,
    `Phone / WhatsApp: ${phone || 'Not provided'}`,
    `Email: ${email || 'Not provided'}`,
    `Area / Location: ${location || 'Lagos'}`,
    `Units: ${unitCount || 'Not specified'}`,
    `Message: ${notes || 'No additional message'}`,
  ].join('\n');

  const whatsappSummary = encodeURIComponent(
    `Hello FairShare, I am ${fullName || 'inquiring'} (${role}). Location: ${
      location || 'Lagos'
    }, Units: ${unitCount}, Meter: ${meterChoice}. ${notes}`
  );

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `FairShare Inquiry — ${fullName || role}`
  )}&body=${encodeURIComponent(plainSummary)}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || submitting) return;

    setSubmitting(true);
    setErrorMessage(null);

    const requestBody = {
      role,
      meterChoice,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      location: location.trim(),
      unitCount: unitCount || '',
      notes: notes.trim(),
      _honey: honeypot,
    };

    try {
      // 1. Primary path: direct browser-side Web3Forms POST using FormData (official browser-only free tier, ~0.7s, no JSON CORS preflight)
      if (WEB3FORMS_KEY) {
        const formData = new FormData();
        formData.append('access_key', WEB3FORMS_KEY);
        formData.append('subject', `New FairShare Inquiry — ${requestBody.fullName} (${role})`);
        formData.append('from_name', 'FairShare Website');
        formData.append('name', requestBody.fullName);
        if (requestBody.email) {
          formData.append('email', requestBody.email);
          formData.append('replyto', requestBody.email);
        }
        formData.append('Role', role);
        formData.append('Meter Model', meterChoice);
        formData.append('Phone / WhatsApp', requestBody.phone);
        formData.append('Area / Location', requestBody.location || 'Not provided');
        formData.append('Number of Units', requestBody.unitCount || 'Not specified');
        formData.append('Message', requestBody.notes || 'No additional notes');
        if (honeypot) {
          formData.append('botcheck', honeypot);
        }

        const w3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });
        const w3Json = await w3Res.json().catch(() => ({}));
        if (w3Res.ok && w3Json?.success) {
          setSubmitStatus('sent');
          return;
        }
        setErrorMessage(
          w3Json?.message ||
            `Could not send to ${COMPANY_INFO.email} right now. You can retry or send via Mail App / WhatsApp below.`
        );
        return;
      }

      // 2. Fallback path: same-origin /api/contact (Resend or server-side FormSubmit relay)
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (apiRes.status !== 404 && apiRes.status !== 405) {
        const data = await apiRes.json().catch(() => ({}));
        if (apiRes.ok && data?.status === 'sent') {
          setSubmitStatus('sent');
          return;
        }
        if (apiRes.ok && data?.status === 'needs_activation') {
          setSubmitStatus('needs_activation');
          return;
        }
        setErrorMessage(
          data?.message ||
            `Could not send to ${COMPANY_INFO.email} right now. You can retry or send via Mail App / WhatsApp below.`
        );
        return;
      }

      // 3. Final pure static hosting fallback: FormData POST to FormSubmit
      const formData = new FormData();
      formData.append('_subject', `New FairShare Inquiry — ${requestBody.fullName} (${role})`);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('_url', window.location.href);
      formData.append('_honey', honeypot);
      formData.append('Role', role);
      formData.append('Meter Model', meterChoice);
      formData.append('Full Name', requestBody.fullName);
      formData.append('Phone / WhatsApp', requestBody.phone);
      formData.append('Email', requestBody.email || 'Not provided');
      formData.append('Area / Location', requestBody.location || 'Not provided');
      formData.append('Number of Units', requestBody.unitCount || 'Not specified');
      formData.append('Message', requestBody.notes || 'No additional notes');
      if (requestBody.email) {
        formData.append('_replyto', requestBody.email);
      }

      const fsRes = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const fsJson = await fsRes.json().catch(() => ({}));
      const msg = typeof fsJson?.message === 'string' ? fsJson.message : '';
      if (fsRes.ok && (fsJson?.success === 'true' || fsJson?.success === true)) {
        setSubmitStatus('sent');
      } else if (msg.toLowerCase().includes('activat')) {
        setSubmitStatus('needs_activation');
      } else {
        setErrorMessage(
          msg ||
            `Could not send automatically right now. You can retry, open your mail app, or message us on WhatsApp.`
        );
      }
    } catch {
      setErrorMessage(
        `Could not reach the mail server right now. You can retry or send via Mail App / WhatsApp below.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setFullName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setUnitCount('8');
    setNotes('');
    setErrorMessage(null);
    setSubmitStatus('idle');
  }

  return (
    <>
      <RailSection bg="bg-void" innerClassName="pt-24 pb-12 sm:pt-28 md:pt-36 md:pb-16">
        <div className="flex flex-col gap-5 max-w-3xl">
          <SectionKicker scan>CONTACT US</SectionKicker>
          <h1 className="t-display text-white">Get started with FairShare.</h1>
          <p className="text-base md:text-xl text-muted leading-relaxed">
            Book a site survey or ask our team about installing FairShare on your property.
          </p>
        </div>
      </RailSection>

      <RailSection bg="bg-ink" innerClassName="py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-line bg-band divide-y divide-line">
              <div className="p-6 flex items-start gap-4">
                <span className="w-10 h-10 border border-line bg-ink flex items-center justify-center text-signal shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="t-meta text-muted block">PHONE &amp; WHATSAPP</span>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono text-base text-white hover:text-signal transition-colors block mt-1"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-6 flex items-start gap-4">
                <span className="w-10 h-10 border border-line bg-ink flex items-center justify-center text-signal shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <span className="t-meta text-muted block">EMAIL</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-mono text-base text-white hover:text-signal transition-colors block mt-1"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="p-6 flex items-start gap-4">
                <span className="w-10 h-10 border border-line bg-ink flex items-center justify-center text-signal shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="t-meta text-muted block">LOCATION</span>
                  <p className="text-base text-white mt-1">{COMPANY_INFO.location}</p>
                </div>
              </div>
            </div>

            <a
              href={`${COMPANY_INFO.whatsappHref}?text=${whatsappSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-terra-ghost w-full justify-between"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-telemetry" />
                <span>Chat on WhatsApp</span>
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 border border-line bg-band p-6 md:p-10">
            {submitStatus !== 'idle' ? (
              <div className="py-6 flex flex-col items-start gap-5 animate-spec-in">
                <span className="w-11 h-11 border border-telemetry/40 bg-telemetry/10 text-telemetry flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                {submitStatus === 'sent' ? (
                  <>
                    <h2 className="t-h3 text-white">
                      Thanks, {fullName}. Your inquiry has been sent.
                    </h2>
                    <p className="text-sm text-muted leading-relaxed">
                      We’ve emailed your details directly to{' '}
                      <span className="text-heading font-mono">{COMPANY_INFO.email}</span>. Our
                      team will reach out to you on{' '}
                      <span className="text-heading font-mono">{phone}</span> shortly.
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="t-h3 text-white">One-time email activation required.</h2>
                    <p className="text-sm text-muted leading-relaxed">
                      FormSubmit has sent a one-click activation link to{' '}
                      <span className="text-heading font-mono">{COMPANY_INFO.email}</span>. Click{' '}
                      <strong className="text-heading">Activate Form</strong> in that inbox once,
                      and all future inquiries will land straight in Gmail automatically.
                    </p>
                  </>
                )}

                <div className="w-full border border-line bg-ink p-4 text-xs text-muted space-y-1.5 font-mono">
                  <div>
                    <span className="text-muted-2">ROLE:</span>{' '}
                    <span className="text-heading">{role}</span>
                  </div>
                  <div>
                    <span className="text-muted-2">METER:</span>{' '}
                    <span className="text-heading">{meterChoice}</span>
                  </div>
                  <div>
                    <span className="text-muted-2">UNITS / AREA:</span>{' '}
                    <span className="text-heading">
                      {unitCount || '—'} · {location || 'Lagos'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`${COMPANY_INFO.whatsappHref}?text=${whatsappSummary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-terra"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Also Chat on WhatsApp</span>
                  </a>
                  <button type="button" onClick={resetForm} className="btn-terra-ghost">
                    <span>Send Another Inquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Spam honeypot (hidden from humans) */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="t-meta text-muted">I AM A *</span>
                    <select
                      name="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm text-heading focus:outline-none"
                    >
                      <option>Property Owner / Landlord</option>
                      <option>Property Manager</option>
                      <option>Tenant / Resident</option>
                      <option>Installer</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="t-meta text-muted">METER MODEL</span>
                    <select
                      name="meter_model"
                      value={meterChoice}
                      onChange={(e) => setMeterChoice(e.target.value)}
                      className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm text-heading focus:outline-none"
                    >
                      <option>Recommend for my building</option>
                      <option>FairShare EM114070 (4G LTE)</option>
                      <option>FairShare EM114084-01 (WiFi)</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="t-meta text-muted">FULL NAME *</span>
                    <input
                      type="text"
                      name="full_name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm text-heading placeholder:text-muted-2 focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="t-meta text-muted">PHONE / WHATSAPP *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 803 000 0000"
                      className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm text-heading placeholder:text-muted-2 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <label className="flex flex-col gap-2 sm:col-span-2">
                    <span className="t-meta text-muted">AREA / LOCATION</span>
                    <input
                      type="text"
                      name="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Lekki, Yaba, Surulere, Ikeja"
                      className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm text-heading placeholder:text-muted-2 focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="t-meta text-muted">UNITS</span>
                    <input
                      type="number"
                      name="units"
                      min={1}
                      max={500}
                      value={unitCount}
                      onChange={(e) => setUnitCount(e.target.value)}
                      className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm font-mono text-heading focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="t-meta text-muted">EMAIL (OPTIONAL)</span>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm text-heading placeholder:text-muted-2 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="t-meta text-muted">MESSAGE</span>
                  <textarea
                    name="message"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us a bit about your property..."
                    className="bg-ink border border-white/20 focus:border-signal px-3.5 py-3 text-sm text-heading placeholder:text-muted-2 focus:outline-none resize-none"
                  />
                </label>

                {errorMessage && (
                  <div
                    role="alert"
                    className="border border-amber-400/40 bg-amber-400/10 p-4 flex flex-col gap-3 text-xs text-heading"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{errorMessage}</p>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pl-6">
                      <a href={mailtoHref} className="underline text-signal hover:text-white">
                        Open in Mail App
                      </a>
                      <span className="text-muted">·</span>
                      <a
                        href={`${COMPANY_INFO.whatsappHref}?text=${whatsappSummary}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-telemetry hover:text-white"
                      >
                        Send via WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-terra w-full sm:w-auto disabled:opacity-65 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <span className="font-mono text-[11px] text-muted">
                    Sent directly to {COMPANY_INFO.email}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </RailSection>
    </>
  );
}
