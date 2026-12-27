"use client";

import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mgvvpkrq");

  if (state.succeeded) {
    return (
      <p role="status" className="card max-w-xl p-6 text-lg text-ink">
        Message sent. I&apos;ll get back to you as soon as I can.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card max-w-xl space-y-5 p-6 sm:p-8">
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-ink">
          Name
        </label>
        <input id="name" name="name" type="text" autoComplete="name" required className="field" />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-ink">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" />
        <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 block text-sm text-red-700" />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-ink">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required className="field" />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 block text-sm text-red-700" />
      </div>
      <ValidationError errors={state.errors} className="block text-sm text-red-700" />
      <button type="submit" disabled={state.submitting} className="btn-primary w-full disabled:opacity-60">
        {state.submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
