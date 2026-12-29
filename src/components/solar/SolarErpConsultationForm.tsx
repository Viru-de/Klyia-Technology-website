import React, {useId, useState} from 'react';
import {AlertCircle, CheckCircle2, Send} from 'lucide-react';
import {
  ERP_CONSULTATION_INDUSTRY_OPTIONS,
  ERP_CONSULTATION_SOLUTION_OPTIONS,
  ERP_MODULES,
} from '../../data/index.ts';

interface SolarErpConsultationFormProps {
  sourcePage: string;
}

const USER_RANGE_OPTIONS = [
  '1 – 5 Users',
  '6 – 15 Users',
  '16 – 40 Users',
  '41 – 100 Users',
  '100+ Users',
];

const DEPLOYMENT_OPTIONS = ['Cloud', 'On-Premise', 'Not Sure'] as const;

export function SolarErpConsultationForm({sourcePage}: SolarErpConsultationFormProps) {
  const formId = useId();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [industry, setIndustry] = useState('Solar & Renewable Energy');
  const [erpSolution, setErpSolution] = useState('Solar ERP & EPC Management');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'CRM and Lead Management',
    'Project Management',
    'Inventory Management',
  ]);
  const [userCount, setUserCount] = useState('6 – 15 Users');
  const [deployment, setDeployment] = useState<(typeof DEPLOYMENT_OPTIONS)[number]>('Cloud');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    statusMessage: string;
  } | null>(null);

  const toggleModule = (modName: string) => {
    setSelectedModules((prev) =>
      prev.includes(modName) ? prev.filter((item) => item !== modName) : [...prev, modName],
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (company.trim().length < 2) {
      setErrorMsg('Please enter your company or business name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Please describe your workflow or project requirement (at least 10 characters).');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm your privacy consent before submitting.');
      return;
    }

    const formattedMessage = [
      `ERP Solution Required: ${erpSolution}`,
      `Industry: ${industry}`,
      `Number of Users: ${userCount}`,
      `Preferred Deployment: ${deployment}`,
      `Modules Required (${selectedModules.length}): ${
        selectedModules.length > 0 ? selectedModules.join(', ') : 'To be scoped during consultation'
      }`,
      '',
      'Project / Workflow Description:',
      description.trim(),
    ].join('\n');

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          type: 'quote',
          name: name.trim(),
          company: company.trim(),
          phone: phone.trim(),
          email: email.trim(),
          industry,
          service: erpSolution,
          subject: `Solar ERP Consultation Request — ${erpSolution}`,
          message: formattedMessage,
          sourcePage,
          sourceSection: 'Solar ERP Consultation Form',
          consent,
          website_url: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        statusMessage?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit your Solar ERP consultation request. Please check your details.');
        return;
      }

      setSuccessData({
        referenceId: data.referenceId || 'KLY-SOLAR',
        statusMessage:
          data.statusMessage ||
          'Your Solar ERP consultation enquiry has been received successfully. Our team will contact you shortly.',
      });
      setDescription('');
      setConsent(false);
    } catch {
      setErrorMsg('Network error submitting your enquiry. Please try again or reach us via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#FF6A1F]/60 bg-[#012523] p-6 sm:p-8 space-y-4 shadow-[0_18px_50px_rgba(1,29,27,0.45)]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5 text-[#FF6A1F]" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-[#FFFFFF]">Solar ERP Consultation Request Saved</h3>
            <p className="text-sm leading-relaxed text-[#FFFFFF]/80">{successData.statusMessage}</p>
            <p className="text-xs font-mono font-semibold pt-1 text-[#FF6A1F]">
              Reference ID: {successData.referenceId}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSuccessData(null)}
          className="rounded-lg border border-[#1D5E5A] bg-[#013230] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:border-[#FF6A1F] hover:text-[#FF6A1F] transition-colors cursor-pointer"
        >
          Submit Another Solar ERP Requirement
        </button>
      </div>
    );
  }

  const labelClass = 'block text-xs font-semibold text-[#FFFFFF]';
  const inputClass =
    'w-full rounded-lg border border-[#1D5E5A] bg-[#013230] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#9BB5B2] focus:border-[#FF6A1F] focus:bg-[#011D1B] focus:outline-none transition-colors';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#1D5E5A] bg-[#012523] p-6 sm:p-8 shadow-[0_18px_50px_rgba(1,29,27,0.45)] space-y-6"
    >
      <div className="space-y-2 border-b border-[#1D5E5A] pb-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#FF6A1F]">
          Direct Engineering Consultation
        </p>
        <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#FFFFFF]">
          Discuss Your Solar ERP Demo or Custom Requirements
        </h3>
        <p className="text-sm leading-relaxed text-[#FFFFFF]/80">
          Share your active team size, monthly project count, and whether you need core Solar ERP configuration, custom workflows, or existing ERP enhancements.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-[#FF6A1F] bg-[#3B1E10] px-4 py-3 text-sm text-[#FFFFFF]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FF6A1F]" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-name`} className={labelClass}>
            Full Name <span className="text-[#FF6A1F]">*</span>
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-company`} className={labelClass}>
            Company Name <span className="text-[#FF6A1F]">*</span>
          </label>
          <input
            id={`${formId}-company`}
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Solar EPC company or firm name"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-phone`} className={labelClass}>
            Phone Number <span className="text-[#FF6A1F]">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-email`} className={labelClass}>
            Business Email <span className="text-[#FF6A1F]">*</span>
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-industry`} className={labelClass}>
            Industry
          </label>
          <select
            id={`${formId}-industry`}
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className={inputClass}
          >
            {ERP_CONSULTATION_INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#012523] text-[#FFFFFF]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-solution`} className={labelClass}>
            ERP Solution Required
          </label>
          <select
            id={`${formId}-solution`}
            value={erpSolution}
            onChange={(e) => setErpSolution(e.target.value)}
            className={inputClass}
          >
            {ERP_CONSULTATION_SOLUTION_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#012523] text-[#FFFFFF]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
          <label htmlFor={`${formId}-users`} className={labelClass}>
            Number of Users
          </label>
          <select
            id={`${formId}-users`}
            value={userCount}
            onChange={(e) => setUserCount(e.target.value)}
            className={inputClass}
          >
            {USER_RANGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#012523] text-[#FFFFFF]">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <span className={labelClass}>Preferred Deployment</span>
        <div className="grid grid-cols-3 gap-3 max-w-md">
          {DEPLOYMENT_OPTIONS.map((option) => {
            const active = deployment === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setDeployment(option)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#FF6A1F] bg-[#FF6A1F] text-[#013230]'
                    : 'border-[#1D5E5A] bg-[#013230] text-[#FFFFFF]/80 hover:border-[#FF6A1F] hover:bg-[#024542] hover:text-[#FFFFFF]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5">
        <span className={labelClass}>Modules Required (Select all applicable)</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {ERP_MODULES.map((mod) => {
            const checked = selectedModules.includes(mod.name);
            return (
              <label
                key={mod.id}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-colors ${
                  checked
                    ? 'border-[#FF6A1F] bg-[#024542] text-[#FFFFFF]'
                    : 'border-[#1D5E5A] bg-[#013230] text-[#FFFFFF]/80 hover:border-[#FF6A1F]/70 hover:bg-[#024542]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleModule(mod.name)}
                  className="h-3.5 w-3.5 rounded shrink-0 accent-[#FF6A1F]"
                />
                <span className="leading-snug">{mod.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${formId}-description`} className={labelClass}>
          Project &amp; Workflow Description <span className="text-[#FF6A1F]">*</span>
        </label>
        <textarea
          id={`${formId}-description`}
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your solar EPC workflow (residential, C&I projects, survey stages, inventory tracking, billing, or existing software you want enhanced)..."
          className={inputClass}
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs cursor-pointer text-[#FFFFFF]/80">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded shrink-0 accent-[#FF6A1F]"
        />
        <span className="leading-relaxed">
          I agree that Klyia Technology may store and review these details solely to prepare a relevant Solar ERP consultation and reply by phone, WhatsApp, or email.
        </span>
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-6 py-3 text-sm font-bold text-[#013230] shadow-sm hover:bg-[#E8590C] hover:text-white disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{submitting ? 'Submitting Solar ERP Request...' : 'Request Free ERP Consultation'}</span>
        </button>
        <span className="text-xs text-[#FFFFFF]/80">
          Saved in system ledger &amp; dispatched directly to klyiatechnology@gmail.com
        </span>
      </div>
    </form>
  );
}
