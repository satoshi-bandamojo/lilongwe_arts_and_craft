import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { useProgrammes } from '../hooks/useProgrammes';
import type {
  ContactFormData,
  ContactValidationErrors,
  EnquiryCategory,
} from '../types/lcac';
import { supabase, supabaseConfigurationMessage } from '../lib/supabase';
import { validateContactForm } from '../utils/validation';
import { Button } from './Button';

const ENQUIRY_CATEGORIES: EnquiryCategory[] = [
  'Programme enquiry',
  'General enquiry',
  'Partnership opportunity',
  'Sponsorship',
  'Volunteering',
  'Other',
];

interface ContactFormProps {
  initialCategory?: EnquiryCategory;
  initialProgrammeSlug?: string;
}

export function ContactForm({
  initialCategory,
  initialProgrammeSlug = '',
}: ContactFormProps) {
  const { programmes, isLoading: programmesLoading, error: programmesError } = useProgrammes();
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    category: initialCategory ?? (initialProgrammeSlug ? 'Programme enquiry' : ''),
    programmeSlug: initialProgrammeSlug,
    message: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submissionStatus, setSubmissionStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (
      !programmesLoading &&
      formData.programmeSlug &&
      (programmesError ||
        !programmes.some((programme) => programme.slug === formData.programmeSlug))
    ) {
      setFormData((previous) => ({ ...previous, programmeSlug: '' }));
    }
  }, [formData.programmeSlug, programmes, programmesError, programmesLoading]);

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
    setSubmissionStatus(null);
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(formData);
    setErrors(result.errors);

    if (!result.isValid) {
      setSubmissionStatus(null);
      return;
    }

    if (!supabase) {
      setSubmissionStatus({
        type: 'error',
        message: supabaseConfigurationMessage,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('contact_enquiries').insert({
        full_name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        category: formData.category,
        programme_slug: formData.programmeSlug || null,
        message: formData.message.trim(),
      });

      if (error) {
        setSubmissionStatus({
          type: 'error',
          message: 'We could not send your enquiry. Please try again later.',
        });
        return;
      }

      setFormData((previous) => ({
        ...previous,
        fullName: '',
        email: '',
        phone: '',
        message: '',
      }));
      setSubmissionStatus({
        type: 'success',
        message: 'Thank you. Your enquiry has been sent.',
      });
    } catch {
      setSubmissionStatus({
        type: 'error',
        message: 'We could not send your enquiry. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="p-6 sm:p-8 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 space-y-5 shadow-[0_6px_22px_rgba(31,27,24,0.05)]"
    >
      <div className="pb-4 border-b border-[#1F1B18]/12">
        <h2 className="font-serif text-2xl font-semibold text-[#1F1B18]">
          Send an Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#1F1B18]/75 leading-relaxed">
          Send a programme question, partnership idea or general enquiry for the LCAC team to review.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-fullName" className="block text-sm font-medium text-[#1F1B18] mb-1.5">
            Full name <span className="text-[#A8432A]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            autoComplete="name"
            required
            maxLength={120}
            value={formData.fullName}
            onChange={(event) => handleChange('fullName', event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className="w-full px-3.5 py-2.5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/25 text-sm text-[#1F1B18] placeholder:text-[#1F1B18]/45 focus:border-[#254D8F] focus:outline-none min-h-[42px]"
          />
          {errors.fullName && <FieldError id="error-fullName">{errors.fullName}</FieldError>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#1F1B18] mb-1.5">
            Email address <span className="text-[#A8432A]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={320}
            value={formData.email}
            onChange={(event) => handleChange('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="name@example.org"
            className="w-full px-3.5 py-2.5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/25 text-sm text-[#1F1B18] placeholder:text-[#1F1B18]/45 focus:border-[#254D8F] focus:outline-none min-h-[42px]"
          />
          {errors.email && <FieldError id="error-email">{errors.email}</FieldError>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#1F1B18] mb-1.5">
            Phone number <span className="text-xs font-normal text-[#1F1B18]/60">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={formData.phone}
            onChange={(event) => handleChange('phone', event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className="w-full px-3.5 py-2.5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/25 text-sm text-[#1F1B18] placeholder:text-[#1F1B18]/45 focus:border-[#254D8F] focus:outline-none min-h-[42px]"
          />
          {errors.phone && <FieldError id="error-phone">{errors.phone}</FieldError>}
        </div>

        <div>
          <label htmlFor="contact-category" className="block text-sm font-medium text-[#1F1B18] mb-1.5">
            Enquiry type <span className="text-[#A8432A]" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-category"
            name="category"
            required
            value={formData.category}
            onChange={(event) => handleChange('category', event.target.value)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'error-category' : undefined}
            className="w-full px-3.5 py-2.5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/25 text-sm text-[#1F1B18] focus:border-[#254D8F] focus:outline-none min-h-[42px]"
          >
            <option value="">Select an enquiry type</option>
            {ENQUIRY_CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          {errors.category && <FieldError id="error-category">{errors.category}</FieldError>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-programme" className="block text-sm font-medium text-[#1F1B18] mb-1.5">
          Programme of interest <span className="text-xs font-normal text-[#1F1B18]/60">(optional)</span>
        </label>
        <select
          id="contact-programme"
          name="programmeSlug"
          value={formData.programmeSlug}
          onChange={(event) => handleChange('programmeSlug', event.target.value)}
          aria-invalid={Boolean(errors.programmeSlug)}
          aria-describedby={errors.programmeSlug ? 'error-programme' : undefined}
          className="w-full px-3.5 py-2.5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/25 text-sm text-[#1F1B18] focus:border-[#254D8F] focus:outline-none min-h-[42px]"
        >
          <option value="">No specific programme</option>
          {programmesLoading && <option value="" disabled>Loading programmes...</option>}
          {programmes.map((programme) => (
            <option key={programme.slug} value={programme.slug}>{programme.title}</option>
          ))}
          {!programmesLoading && !programmesError && programmes.length === 0 && (
            <option value="" disabled>No published programmes available</option>
          )}
        </select>
        {errors.programmeSlug && <FieldError id="error-programme">{errors.programmeSlug}</FieldError>}
        {programmesError && (
          <p role="alert" className="mt-1.5 text-xs text-[#A8432A]">
            Programme options could not be loaded: {programmesError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#1F1B18] mb-1.5">
          Message <span className="text-[#A8432A]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          value={formData.message}
          onChange={(event) => handleChange('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          placeholder="Tell us how you would like to connect with LCAC."
          className="w-full px-3.5 py-2.5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/25 text-sm text-[#1F1B18] placeholder:text-[#1F1B18]/45 focus:border-[#254D8F] focus:outline-none"
        />
        {errors.message && <FieldError id="error-message">{errors.message}</FieldError>}
      </div>

      {submissionStatus && (
        <p
          role={submissionStatus.type === 'error' ? 'alert' : 'status'}
          className={
            submissionStatus.type === 'error'
              ? 'rounded-sm border border-[#A8432A]/30 bg-[#A8432A]/5 p-4 text-sm leading-relaxed text-[#A8432A]'
              : 'rounded-sm border border-[#1A2E4C]/30 bg-[#1A2E4C]/5 p-4 text-sm leading-relaxed text-[#1A2E4C]'
          }
        >
          {submissionStatus.message}
        </p>
      )}

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
        </Button>
      </div>
    </form>
  );
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A8432A]">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
