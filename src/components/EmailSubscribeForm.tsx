import { useState } from 'react';
import { Button } from './Button';

export function EmailSubscribeForm() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(
      'Email subscriptions are not connected yet. Your address has not been saved or sent.'
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-xl text-left"
    >
      <label htmlFor="updates-email" className="mb-2 block text-sm font-medium text-[#272522]">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="updates-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          aria-describedby="updates-email-note"
          className="min-h-[46px] min-w-0 flex-1 rounded-md border border-[#272522]/25 bg-[#F7F2E8] px-3.5 py-2.5 text-sm text-[#272522] placeholder:text-[#272522]/45 focus:border-[#963F2D] focus:outline-none"
        />
        <Button type="submit" variant="primary" size="lg">
          Subscribe
        </Button>
      </div>
      <p id="updates-email-note" className="mt-2 text-xs text-[#272522]/65">
        Establishment and programme updates will be shared when they are available.
      </p>
      {status && (
        <p role="status" aria-live="polite" className="mt-3 text-sm text-[#7A3223]">
          {status}
        </p>
      )}
    </form>
  );
}
