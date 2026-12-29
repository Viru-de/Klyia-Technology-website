import React, {useEffect, useId, useState} from 'react';
import {AlertCircle, CheckCircle2, Send} from 'lucide-react';
import {
  ERP_CONSULTATION_INDUSTRY_OPTIONS,
  ERP_CONSULTATION_SOLUTION_OPTIONS,
  ERP_MODULES,
} from '../../data/index.ts';

interface ErpConsultationFormProps {
  sourcePage: string;
  preselectedSolution?: string;
  preselectedIndustry?: string;
  heading?: string;
  subheading?: string;
  variant?: 'light' | 'dark';
}

const USER_RANGE_OPTIONS = [
  '1 – 5 Users',
  '6 – 15 Users',
  '16 – 40 Users',
  '41 – 100 Users',
  '100+ Users',
];

const DEPLOYMENT_OPTIONS = ['Cloud', 'On-Premise', 'Not Sure'] as const;

export function ErpConsultationForm({
  sourcePage,
  preselectedSolution = 'Manufacturing & Industrial ERP',
  preselectedIndustry = 'Manufacturing & Steel',
  heading = 'Request Free ERP Consultation & Custom Architecture Demo',
  subheading = 'Share your operational workflow, preferred deployment, and modules required. Your enquiry saves directly to our engineering desk for tailored scoping.',
  variant = 'light',
}: ErpConsultationFormProps) {
  const isDark = variant === 'dark';
  const formId = useId();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [industry, setIndustry] = useState(preselectedIndustry);
  const [erpSolution, setErpSolution] = useState(preselectedSolution);
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Inventory Management',
    'Finance & Accounting',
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
    emailDelivered: boolean;
    statusMessage: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedSolution) {
      setErpSolution(preselectedSolution);
    }
  }, [preselectedSolution]);

  useEffect(() => {
    if (preselectedIndustry) {
      setIndustry(preselectedIndustry);
    }
  }, [preselectedIndustry]);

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
          subject: `ERP Consultation Request — ${erpSolution}`,
          message: formattedMessage,
          sourcePage,
          sourceSection: 'ERP Consultation Form',
          consent,
          website_url: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        emailDelivered?: boolean;
        statusMessage?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to submit your ERP consultation request. Please check your details.');
        return;
      }

      setSuccessData({
        referenceId: data.referenceId || 'KLY-ERP',
        emailDelivered: data.emailDelivered !== false,
        statusMessage:
          data.statusMessage ||
          'Your ERP consultation enquiry has been received successfully. Our team will contact you shortly.',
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
        className={
          isDark
            ? 'rounded-2xl border border-[#FF6A1F]/45 bg-[#012523] p-6 sm:p-8 space-y-4 shadow-lg'
            : 'rounded-2xl border border-[#1D5E5A]/35 bg-[#FFFFFF] p-6 sm:p-8 space-y-4 shadow-sm'
        }
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`w-6 h-6 shrink-0 mt-0.5 ${isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'}`}
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <h3 className={`text-lg font-bold ${isDark ? 'text-[#FFFFFF]' : 'text-[#013230]'}`}>
              ERP Consultation Request Saved
            </h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-[#FFFFFF]/80' : 'text-[#2D5452]'}`}>
              {successData.statusMessage}
            </p>
            <p
              className={`text-xs font-mono font-semibold pt-1 ${
                isDark ? 'text-[#FFFFFF]' : 'text-[#013230]'
              }`}
            >
              Reference ID: {successData.referenceId}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSuccessData(null)}
          className={
            isDark
              ? 'rounded-lg border border-[#1D5E5A] bg-[#013230] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:border-[#FF6A1F] hover:text-[#FF6A1F] transition-colors cursor-pointer'
              : 'rounded-lg border border-[#013230] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#013230] hover:bg-[#013230] hover:text-[#FFFFFF] transition-colors cursor-pointer'
          }
        >
          Submit Another ERP Requirement
        </button>
      </div>
    );
  }

  const labelClass = isDark
    ? 'block text-xs font-semibold text-[#FFFFFF]'
    : 'block text-xs font-semibold text-[#013230]';

  const inputClass = isDark
    ? 'w-full rounded-lg border border-[#1D5E5A] bg-[#013230] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/80/60 focus:border-[#FF6A1F] focus:outline-none'
    : 'w-full rounded-lg border border-[#013230]/15 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#013230] placeholder:text-[#446B68]/65 focus:border-[#FF6A1F] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        isDark
          ? 'rounded-2xl border border-[#134E4B] bg-[#012523] p-6 sm:p-8 shadow-lg space-y-6'
          : 'rounded-2xl border border-[#013230]/15 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm space-y-6'
      }
    >
      <div className={`space-y-2 border-b pb-4 ${isDark ? 'border-[#134E4B]' : 'border-[#013230]/15'}`}>
        <p
          className={`text-xs font-bold uppercase tracking-wider ${
            isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'
          }`}
        >
          Direct Engineering Consultation
        </p>
        <h3
          className={`font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold ${
            isDark ? 'text-[#FFFFFF]' : 'text-[#013230]'
          }`}
        >
          {heading}
        </h3>
        <p className={`text-sm leading-relaxed ${isDark ? 'text-[#FFFFFF]/80' : 'text-[#2D5452]'}`}>
          {subheading}
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className={
            isDark
              ? 'flex items-start gap-2.5 rounded-lg border border-[#FF6A1F]/60 bg-[#FF6A1F]/15 px-4 py-3 text-sm text-[#FFFFFF]'
              : 'flex items-start gap-2.5 rounded-lg border border-[#C9480A]/50 bg-[#FF6A1F]/12 px-4 py-3 text-sm text-[#013230]'
          }
        >
          <AlertCircle
            className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'}`}
            aria-hidden="true"
          />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Spam Honeypot */}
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

      {/* Contact & Company Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-name`} className={labelClass}>
            Full Name <span className={isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'}>*</span>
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
            Company Name <span className={isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'}>*</span>
          </label>
          <input
            id={`${formId}-company`}
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization or firm name"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-phone`} className={labelClass}>
            Phone Number <span className={isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'}>*</span>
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
            Business Email <span className={isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'}>*</span>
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

      {/* Industry, ERP Solution, Users & Deployment */}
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
              <option key={opt} value={opt} className={isDark ? 'bg-[#013230] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#013230]'}>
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
              <option key={opt} value={opt} className={isDark ? 'bg-[#013230] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#013230]'}>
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
              <option key={opt} value={opt} className={isDark ? 'bg-[#013230] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#013230]'}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Preferred Deployment */}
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
                className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isDark
                    ? active
                      ? 'border-[#FF6A1F] bg-[#FF6A1F] text-[#013230] font-bold'
                      : 'border-[#1D5E5A] bg-[#013230] text-[#FFFFFF] hover:border-[#FF6A1F]/70'
                    : active
                      ? 'border-[#013230] bg-[#013230] text-[#FFFFFF]'
                      : 'border-[#013230]/15 bg-[#FFFFFF] text-[#013230] hover:bg-[#013230]/5'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-Select Modules Required */}
      <div className="space-y-2.5">
        <span className={labelClass}>Modules Required (Select all applicable)</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {ERP_MODULES.map((mod) => {
            const checked = selectedModules.includes(mod.name);
            return (
              <label
                key={mod.id}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-colors ${
                  isDark
                    ? checked
                      ? 'border-[#FF6A1F] bg-[#034C48] text-[#FFFFFF]'
                      : 'border-[#1D5E5A] bg-[#013230] text-[#FFFFFF]/80 hover:border-[#FF6A1F]/60'
                    : checked
                      ? 'border-[#FF6A1F] bg-[#FF6A1F]/10 text-[#013230] font-semibold'
                      : 'border-[#013230]/15 bg-[#FFFFFF] text-[#2D5452] hover:border-[#013230]/40'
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

      {/* Project Description */}
      <div className="space-y-1.5">
        <label htmlFor={`${formId}-description`} className={labelClass}>
          Project &amp; Workflow Description <span className={isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'}>*</span>
        </label>
        <textarea
          id={`${formId}-description`}
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your current workflow (branches, stock units, billing volume, approvals, or existing data you want migrated)..."
          className={inputClass}
        />
      </div>

      {/* Privacy Consent */}
      <label
        className={`flex items-start gap-2.5 text-xs cursor-pointer ${
          isDark ? 'text-[#FFFFFF]/80' : 'text-[#2D5452]'
        }`}
      >
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded shrink-0 accent-[#FF6A1F]"
        />
        <span className="leading-relaxed">
          I agree that Klyia Technology may store and review these details solely to prepare a relevant ERP consultation and reply by phone, WhatsApp, or email.
        </span>
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-6 py-3 text-sm font-bold text-[#013230] shadow-sm hover:bg-[#E8590C] hover:text-white disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{submitting ? 'Submitting ERP Request...' : 'Request Free ERP Consultation'}</span>
        </button>
        <span className={`text-xs ${isDark ? 'text-[#FFFFFF]/80' : 'text-[#446B68]'}`}>
          Saved in system ledger &amp; dispatched directly to klyiatechnology@gmail.com
        </span>
      </div>
    </form>
  );
}
