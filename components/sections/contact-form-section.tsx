"use client";

import { FormEvent, useMemo, useState } from "react";

import { sendAnalyticsEvent } from "@/lib/analytics/events";
import { getGhlPublicConfig } from "@/lib/config";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface ContactFormSectionProps {
  template: DentalTemplateDefinition;
}

interface ContactFormInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
}

const defaultInput: ContactFormInput = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  notes: "",
};

export function ContactFormSection({ template }: ContactFormSectionProps) {
  const [formInput, setFormInput] = useState<ContactFormInput>(defaultInput);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const publicConfig = useMemo(() => getGhlPublicConfig(), []);
  const formId = publicConfig.formIds[template.slug];
  const embedSrc = `https://api.leadconnectorhq.com/widget/form/${formId}`;
  const isSandbox = !formId || formId === "replace-with-public-form-id";

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      await sendAnalyticsEvent({
        eventName: "form_start",
        templateSlug: template.slug,
        source: "new-patient-offer-custom-form",
      });

      const response = await fetch("/api/ghl/contacts", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          ...formInput,
          templateSlug: template.slug,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit the contact request.");
      }

      await sendAnalyticsEvent({
        eventName: "form_submit",
        templateSlug: template.slug,
        source: "new-patient-offer-custom-form",
      });

      setMessage("Thanks! Our team will contact you shortly.");
      setFormInput(defaultInput);
    } catch {
      setMessage("Submission failed. Please try again or call the clinic directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="w-full bg-slate-900 py-16 text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-2 md:px-10">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Book Your Visit</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Submit your appointment details via our secure booking partner below. If you experience any loading issues, please use the fallback request form on the right.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            {isSandbox ? (
              <div className="flex flex-col items-center justify-center p-8 text-center min-h-[520px]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-950 text-sky-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h4 className="mt-4 text-base font-semibold text-white">Booking System in Sandbox Mode</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 max-w-xs">
                  The GoHighLevel widget is currently offline. Setup <code className="rounded bg-slate-900 px-1 py-0.5 text-[10px] text-sky-300">NEXT_PUBLIC_GHL_FORM_ID_NEW_PATIENT_OFFER</code> in your environment parameters to link a live GHL form.
                </p>
                <div className="mt-6">
                  <span className="inline-flex items-center rounded-full bg-emerald-950 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-900/50">
                    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    API Fallback Active
                  </span>
                </div>
              </div>
            ) : (
              <iframe
                title="GHL New Patient Form"
                src={embedSrc}
                className="min-h-[520px] w-full"
                loading="lazy"
              />
            )}
          </div>
        </div>

        <div className="dark-form-panel rounded-2xl border border-slate-800 bg-slate-950/40 p-6 md:p-8">
          <h3 className="text-xl font-bold text-white">Request a Callback</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Fill out your details below. A patient care coordinator will call or text you shortly to answer questions and schedule your new patient visit.
          </p>
          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                className="form-input"
                placeholder="First name"
                value={formInput.firstName}
                onChange={(event) => setFormInput((prev) => ({ ...prev, firstName: event.target.value }))}
              />
              <input
                required
                className="form-input"
                placeholder="Last name"
                value={formInput.lastName}
                onChange={(event) => setFormInput((prev) => ({ ...prev, lastName: event.target.value }))}
              />
            </div>
            <input
              required
              type="email"
              className="form-input"
              placeholder="Email address"
              value={formInput.email}
              onChange={(event) => setFormInput((prev) => ({ ...prev, email: event.target.value }))}
            />
            <input
              required
              className="form-input"
              placeholder="Phone number"
              value={formInput.phone}
              onChange={(event) => setFormInput((prev) => ({ ...prev, phone: event.target.value }))}
            />
            <textarea
              className="form-input min-h-28"
              placeholder="Add any specific dental issues, insurance details, or preferences..."
              value={formInput.notes}
              onChange={(event) => setFormInput((prev) => ({ ...prev, notes: event.target.value }))}
            />
            <button
              type="submit"
              disabled={submitting}
              className="cta-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Send Request"}
            </button>
            {message ? (
              <p className="mt-3 text-center text-sm font-semibold text-emerald-400">{message}</p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
