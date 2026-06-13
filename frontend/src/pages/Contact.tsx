import { FormEvent, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';
import { Seo } from '@/components/Seo';
import { PageHeader } from '@/components/sections/PageHeader';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/hooks/useToast';
import { contactApi, type ContactPayload } from '@/api/services';
import { getApiErrorMessage, getFieldErrors } from '@/api/client';
import { SITE } from '@/lib/content';

const TYPES = [
  { value: 'demo', label: 'Request a demo' },
  { value: 'sales', label: 'Talk to sales' },
  { value: 'support', label: 'Get support' },
  { value: 'general', label: 'General enquiry' },
];

const EMPTY: ContactPayload = {
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
  type: 'general',
};

const Contact = () => {
  const [params] = useSearchParams();
  const initialType = params.get('type') ?? 'general';
  const { notify } = useToast();

  const [form, setForm] = useState<ContactPayload>({ ...EMPTY, type: initialType });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key: keyof ContactPayload, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    try {
      await contactApi.submit(form);
      setDone(true);
      notify('Message sent — we’ll be in touch shortly.', 'success');
      setForm({ ...EMPTY, type: initialType });
    } catch (err) {
      setErrors(getFieldErrors(err));
      notify(getApiErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Contact the RMS team for a demo, sales enquiry, or support. Distributed nation-wide by Intelligent Systems Design."
        path="/contact"
      />
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk traffic"
        description="Request a demo, ask about pricing, or get technical support — we’d love to hear from you."
      />

      <section className="section">
        <div className="container-rms grid gap-10 lg:grid-cols-5">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-navy">Get in touch</h2>
            <p className="mt-3 text-slate-500">
              {SITE.distributor} is the sole authorised distributor of the Road Management System,
              operating nation-wide.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-pink-soft">
                  <FiMail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">Email</p>
                  <a href={`mailto:${SITE.email}`} className="text-sm text-slate-500 hover:text-pink-600 break-all">
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-pink-soft">
                  <FiPhone className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">Phone</p>
                  <a href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`} className="text-sm text-slate-500 hover:text-pink-600">
                    {SITE.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-pink-soft">
                  <FiMapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">Address</p>
                  <p className="text-sm text-slate-500">{SITE.address}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {done ? (
              <div className="card flex flex-col items-center justify-center p-12 text-center">
                <FiCheckCircle className="h-14 w-14 text-emerald-500" aria-hidden />
                <h3 className="mt-4 text-xl font-bold text-navy">Thank you!</h3>
                <p className="mt-2 max-w-sm text-slate-500">
                  Your message has been received. A member of our team will get back to you shortly.
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-6 sm:p-8" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" required error={errors.name}>
                    <input
                      className="input"
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      autoComplete="name"
                      required
                    />
                  </Field>
                  <Field label="Email" required error={errors.email}>
                    <input
                      type="email"
                      className="input"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </Field>
                  <Field label="Phone" error={errors.phone}>
                    <input
                      className="input"
                      value={form.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="Company" error={errors.company}>
                    <input
                      className="input"
                      value={form.company}
                      onChange={(e) => set('company', e.target.value)}
                      autoComplete="organization"
                    />
                  </Field>
                </div>

                <Field label="Enquiry type" className="mt-4">
                  <select
                    className="input"
                    value={form.type}
                    onChange={(e) => set('type', e.target.value)}
                  >
                    {TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Subject" required error={errors.subject} className="mt-4">
                  <input
                    className="input"
                    value={form.subject}
                    onChange={(e) => set('subject', e.target.value)}
                    required
                  />
                </Field>

                <Field label="Message" required error={errors.message} className="mt-4">
                  <textarea
                    className="input min-h-[140px] resize-y"
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    required
                  />
                </Field>

                <Button type="submit" loading={submitting} className="mt-6 w-full">
                  <FiSend aria-hidden /> Send message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

const Field = ({ label, required, error, className, children }: FieldProps) => (
  <div className={className}>
    {/* Implicit label association: the form control is nested inside <label>. */}
    <label className="block">
      <span className="label">
        {label} {required && <span className="text-pink-600" aria-hidden>*</span>}
      </span>
      {children}
    </label>
    {error && (
      <p className="mt-1 text-xs text-rose-500" role="alert">{error}</p>
    )}
  </div>
);

export default Contact;
