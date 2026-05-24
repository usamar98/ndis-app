import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import SectionReveal from './SectionReveal.jsx';
import { SectionHeading } from './ui.jsx';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  area: '',
  planType: '',
  service: '',
  message: '',
};

const planTypes = ['Self-managed', 'Plan-managed', 'NDIA-managed', 'Not sure yet'];
const serviceOptions = [
  'Daily Living Support',
  'Personal Care',
  'Community Access',
  'Supported Independent Living',
  'Respite & Short-Term Accommodation',
  'Transport Support',
  'Domestic Assistance',
  'Life Skills Development',
  'Support Coordination Assistance',
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone number.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.area.trim()) nextErrors.area = 'Please enter your suburb or area.';
    if (!form.planType) nextErrors.planType = 'Please choose a plan type.';
    if (!form.service) nextErrors.service = 'Please choose a service.';

    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  };

  return (
    <section id="contact" className="section-pad bg-navy text-white">
      <div className="page-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Request a free consultation and take the next calm step."
          >
            <span className="text-white/[0.72]">
              Share a few details about your support needs. This form is a frontend-only demo and
              will not send information to a backend.
            </span>
          </SectionHeading>

          <div className="mt-9 grid gap-4">
            <a
              href="tel:1300000000"
              className="focus-ring flex items-center gap-4 rounded-[1.5rem] bg-white/[0.09] p-5 transition hover:bg-white/[0.12]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-orange text-white">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-black">1300 000 000</span>
                <span className="block text-sm text-white/[0.68]">Placeholder phone number</span>
              </span>
            </a>
            <a
              href="mailto:hello@yourcaresupport.com.au"
              className="focus-ring flex items-center gap-4 rounded-[1.5rem] bg-white/[0.09] p-5 transition hover:bg-white/[0.12]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-sage text-navy">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-black">hello@yourcaresupport.com.au</span>
                <span className="block text-sm text-white/[0.68]">Placeholder email address</span>
              </span>
            </a>
          </div>
        </SectionReveal>

        <SectionReveal delay={120}>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-[2.5rem] border border-white/[0.12] bg-white/[0.08] p-5 shadow-soft backdrop-blur-xl sm:p-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Full Name"
                value={form.name}
                error={errors.name}
                onChange={(value) => updateField('name', value)}
              />
              <Field
                label="Phone Number"
                value={form.phone}
                error={errors.phone}
                inputMode="tel"
                onChange={(value) => updateField('phone', value)}
              />
              <Field
                label="Email Address"
                value={form.email}
                error={errors.email}
                type="email"
                onChange={(value) => updateField('email', value)}
              />
              <Field
                label="Suburb / Area"
                value={form.area}
                error={errors.area}
                onChange={(value) => updateField('area', value)}
              />
              <SelectField
                label="NDIS Plan Type"
                value={form.planType}
                error={errors.planType}
                options={planTypes}
                onChange={(value) => updateField('planType', value)}
              />
              <SelectField
                label="Service Required"
                value={form.service}
                error={errors.service}
                options={serviceOptions}
                onChange={(value) => updateField('service', value)}
              />
              <div className="sm:col-span-2">
                <label className="text-sm font-black text-white" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="5"
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  placeholder="Tell us what kind of support you are looking for..."
                  className="focus-ring mt-2 w-full resize-none rounded-[1.25rem] border border-white/[0.12] bg-white/[0.92] px-4 py-3 text-navy placeholder:text-navy-soft/[0.58]"
                />
              </div>
            </div>

            {submitted ? (
              <div className="mt-5 rounded-[1.4rem] border border-sage/30 bg-sage/20 p-4 text-sm font-bold text-white">
                Frontend-only preview: your enquiry looks ready, but no message has been sent.
              </div>
            ) : null}

            <button
              type="submit"
              className="focus-ring mt-7 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-orange px-6 py-4 text-base font-black text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-clay sm:w-auto"
            >
              Request a Free Consultation
              <ShieldCheck className="h-5 w-5" />
            </button>
            <p className="mt-5 text-sm leading-6 text-white/[0.64]">
              Privacy reassurance: your details should be handled respectfully and only used to
              respond to your enquiry. This demo form does not submit anywhere.
            </p>
          </form>
        </SectionReveal>
      </div>
    </section>
  );
}

function Field({ label, value, error, onChange, type = 'text', inputMode }) {
  const id = label.toLowerCase().replace(/\s+/g, '-').replace('/', '');
  return (
    <div>
      <label className="text-sm font-black text-white" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring mt-2 w-full rounded-[1.25rem] border border-white/[0.12] bg-white/[0.92] px-4 py-3 text-navy placeholder:text-navy-soft/[0.58]"
      />
      {error ? <p className="mt-2 text-sm font-bold text-orange-light">{error}</p> : null}
    </div>
  );
}

function SelectField({ label, value, error, options, onChange }) {
  const id = label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div>
      <label className="text-sm font-black text-white" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring mt-2 w-full rounded-[1.25rem] border border-white/[0.12] bg-white/[0.92] px-4 py-3 text-navy"
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <p className="mt-2 text-sm font-bold text-orange-light">{error}</p> : null}
    </div>
  );
}
