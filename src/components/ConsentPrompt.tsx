import { useState } from 'react';
import { supabase, supabaseConfigurationMessage } from '../lib/supabase';

const TERMS_VERSION = '2026-12';
const PRIVACY_POLICY_VERSION = '2026-12';
const VISIT_ID_KEY = 'lcac:consent:visit-id';
const ACCEPTED_KEY = `lcac:consent:accepted:${TERMS_VERSION}:${PRIVACY_POLICY_VERSION}`;

interface ConsentSession {
  visitId: string | null;
  error: string | null;
}

interface ConsentPromptProps {
  onAccepted: () => void;
}

function createConsentSession(): ConsentSession {
  try {
    const existingVisitId = window.sessionStorage.getItem(VISIT_ID_KEY);
    if (existingVisitId) {
      return { visitId: existingVisitId, error: null };
    }

    const visitId = window.crypto.randomUUID();
    window.sessionStorage.setItem(VISIT_ID_KEY, visitId);
    return { visitId, error: null };
  } catch (error) {
    console.error('Could not initialize the consent session.', error);
    return {
      visitId: null,
      error: 'Enable session storage in your browser to continue.',
    };
  }
}

export function hasCurrentSessionConsent(): boolean {
  try {
    return window.sessionStorage.getItem(ACCEPTED_KEY) === 'true';
  } catch (error) {
    console.error('Could not read the consent session.', error);
    return false;
  }
}

export function ConsentPrompt({ onAccepted }: ConsentPromptProps) {
  const [session] = useState(createConsentSession);
  const [hasReadPolicies, setHasReadPolicies] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAccept = async () => {
    if (!supabase || !session.visitId || !hasReadPolicies) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const { error } = await supabase.from('site_visit_consents').insert({
        visit_id: session.visitId,
        terms_version: TERMS_VERSION,
        privacy_policy_version: PRIVACY_POLICY_VERSION,
      });

      if (error && error.code !== '23505') {
        console.error('Could not record visitor consent.', error);
        setErrorMessage(
          `Consent could not be recorded: ${error.message} (${error.code}).`,
        );
        return;
      }

      window.sessionStorage.setItem(ACCEPTED_KEY, 'true');
      onAccepted();
    } catch (error) {
      console.error('Could not record visitor consent.', error);
      setErrorMessage(
        error instanceof Error
          ? `Consent could not be recorded: ${error.message}`
          : 'Consent could not be recorded because of an unexpected error.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
      className="fixed bottom-4 right-4 z-[70] max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md overflow-y-auto rounded-sm border border-[#1F1B18]/15 bg-[#FAF7F0] p-5 shadow-[0_12px_36px_rgba(31,27,24,0.18)] sm:bottom-6 sm:right-6 sm:p-6"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8432A]">
        Before you continue
      </p>
      <h1
        id="consent-title"
        className="mt-1.5 font-serif text-2xl font-semibold text-[#1F1B18]"
      >
        Review our policies
      </h1>
      <p className="mt-2 text-xs leading-relaxed text-[#1F1B18]/80">
        Read the Terms of Use and Privacy Policy, then confirm to continue. We
        record this acknowledgement once per browser session.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <a
          href="/terms"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm border border-[#1F1B18]/15 bg-[#F4EFE4] p-3 text-xs font-semibold text-[#1A2E4C] underline decoration-[#1A2E4C]/40 underline-offset-4 hover:bg-[#EEE6D7]"
        >
          Read Terms of Use
          <span className="mt-1 block text-[10px] font-normal text-[#1F1B18]/65">
            Opens in a new tab
          </span>
        </a>
        <a
          href="/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm border border-[#1F1B18]/15 bg-[#F4EFE4] p-3 text-xs font-semibold text-[#1A2E4C] underline decoration-[#1A2E4C]/40 underline-offset-4 hover:bg-[#EEE6D7]"
        >
          Read Privacy Policy
          <span className="mt-1 block text-[10px] font-normal text-[#1F1B18]/65">
            Opens in a new tab
          </span>
        </a>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#1F1B18]">
        <input
          type="checkbox"
          checked={hasReadPolicies}
          onChange={(event) => setHasReadPolicies(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#1A2E4C]"
        />
        <span>
          I have read and agree to the Terms of Use and acknowledge the Privacy
          Policy.
        </span>
      </label>

      {(!session.visitId || !supabase) && (
        <p role="alert" className="mt-3 text-xs text-[#A8432A]">
          {session.error ?? supabaseConfigurationMessage}
        </p>
      )}
      {errorMessage && (
        <p role="alert" className="mt-3 text-xs text-[#A8432A]">
          {errorMessage}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={handleAccept}
          disabled={
            !hasReadPolicies ||
            isSubmitting ||
            !session.visitId ||
            !supabase
          }
          className="min-h-10 rounded-sm bg-[#A8432A] px-4 py-2 text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#86331F] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Recording consent...' : 'Agree and continue'}
        </button>
        <a
          href="about:blank"
          className="text-xs font-medium text-[#1F1B18]/70 underline underline-offset-4 hover:text-[#1F1B18]"
        >
          Leave the website
        </a>
      </div>
    </section>
  );
}
