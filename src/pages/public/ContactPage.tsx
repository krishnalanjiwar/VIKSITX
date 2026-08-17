import { useState, type FormEvent } from 'react';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { validateEmail } from '../../lib/utils';
import { CheckCircle, Mail, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

interface FormData {
  name: string;
  organization: string;
  email: string;
  role: string;
  orgType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  organization?: string;
  email?: string;
  role?: string;
  orgType?: string;
  message?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({ name: '', organization: '', email: '', role: '', orgType: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.organization.trim()) e.organization = 'Organization / Location is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!validateEmail(form.email)) e.email = 'Please enter a valid email address';
    if (!form.role.trim()) e.role = 'Role / Relationship is required';
    if (!form.orgType) e.orgType = 'Please select report category';
    if (!form.message.trim()) e.message = 'Description is required';
    else if (form.message.trim().length < 20) e.message = 'Please provide at least 20 characters of detail';
    return e;
  }

  function handleBlur(field: keyof FormData) {
    const fieldErrors = validate();
    setErrors(prev => ({ ...prev, [field]: fieldErrors[field] }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  }

  function update(field: keyof FormData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-8 py-24 text-center bg-[#0c0d0e] min-h-screen text-[#f5f5f0]">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }}>
          <div className="w-14 h-14 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/30 flex items-center justify-center mx-auto mb-4 text-[#22c55e]">
            <CheckCircle size={28} />
          </div>
          <h1 className="font-bebas text-[36px] text-white tracking-wide uppercase mb-2">INCIDENT INTAKE RECORDED</h1>
          <p className="text-[14px] text-[#9ca3af] mb-6">Your report has been logged into the ViksitX intelligence pipeline. Assigned district officers will evaluate your submission for on-site audit dispatch.</p>
          <div className="flex items-center justify-center gap-2 text-[12px] font-mono text-[#9ca3af]">
            <Mail size={14} className="text-[#22c55e]" />
            Confirmation tracking code dispatched to {form.email}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#0c0d0e] text-[#f5f5f0] min-h-screen py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 bg-[#22c55e] text-white px-3 py-1 rounded-[var(--radius-sm)] text-[11px] font-mono font-bold uppercase tracking-wider mb-4">
            <AlertTriangle size={13} /> CITIZEN & REGULATORY INTAKE
          </div>
          <h1 className="font-bebas text-[48px] sm:text-[64px] tracking-wide text-white leading-none uppercase mb-4">
            REPORT A RISK OR REQUEST ACCESS
          </h1>
          <p className="text-[16px] font-editorial italic text-[#cbd5e1] leading-relaxed mb-8">
            Submit suspected food poisoning symptoms, chemical additive violations, or request official regulatory deployment for state health agencies.
          </p>
          <div className="space-y-3 font-mono text-[12px] text-[#9ca3af]">
            <div className="flex items-center gap-2"><CheckCircle size={14} className="text-[#22c55e]" /> Direct pipeline into district inspector dispatch</div>
            <div className="flex items-center gap-2"><CheckCircle size={14} className="text-[#22c55e]" /> Option for anonymous whistleblower protection</div>
            <div className="flex items-center gap-2"><CheckCircle size={14} className="text-[#22c55e]" /> Automated laboratory swab matching</div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-5 bg-[#131416] border border-[#26282c] rounded-[var(--radius-xl)] p-6 sm:p-8 shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Full Name" required value={form.name} onChange={e => update('name', e.target.value)} onBlur={() => handleBlur('name')} error={errors.name} placeholder="Dr. Anil Kumar or Citizen Name" />
              <Input label="Organization / Venue" required value={form.organization} onChange={e => update('organization', e.target.value)} onBlur={() => handleBlur('organization')} error={errors.organization} placeholder="e.g. Green Leaf Kitchen or FDA Agency" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Contact Email" required type="email" value={form.email} onChange={e => update('email', e.target.value)} onBlur={() => handleBlur('email')} error={errors.email} placeholder="you@agency.gov.in" />
              <Input label="Role / Designation" required value={form.role} onChange={e => update('role', e.target.value)} onBlur={() => handleBlur('role')} error={errors.role} placeholder="e.g. Consumer, Food Officer, Auditor" />
            </div>
            <Select
              label="Report Category / Entity Type"
              required
              value={form.orgType}
              onChange={e => update('orgType', e.target.value)}
              onBlur={() => handleBlur('orgType')}
              error={errors.orgType}
              options={[
                { value: '', label: 'Select category' },
                { value: 'poisoning', label: 'Food Poisoning / Acute Illness Report' },
                { value: 'chemical', label: 'Banned Additive / Chemical Adulteration' },
                { value: 'hygiene', label: 'Restaurant / Kitchen Hygiene Violation' },
                { value: 'agency_access', label: 'Government Agency Platform Access Request' },
                { value: 'lab_integration', label: 'Food Testing Laboratory Telemetry Feed' },
              ]}
            />
            <Textarea label="Incident Details & Symptoms" required value={form.message} onChange={e => update('message', e.target.value)} onBlur={() => handleBlur('message')} error={errors.message} placeholder="Describe the food item consumed, timestamp, venue location, symptoms experienced, or suspected banned ingredient..." />
            <Button type="submit" loading={submitting} className="w-full sm:w-auto bg-[#22c55e] hover:bg-[#16a34a] text-white font-mono uppercase tracking-wider">
              {submitting ? 'TRANSMITTING...' : 'TRANSMIT REPORT →'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
