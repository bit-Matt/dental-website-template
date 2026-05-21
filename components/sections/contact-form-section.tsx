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
    <section id="lead-form" className="w-full bg-zinc-950 py-16 text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-2 md:px-10">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Book your consultation</h2>
          <p className="mt-3 text-zinc-300">
            Default launch path uses a GHL embed for speed. Custom API submission is available below as a fallback.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800 bg-black">
            <iframe
              title="GHL New Patient Form"
              src={embedSrc}
              className="min-h-[520px] w-full"
              loading="lazy"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h3 className="text-xl font-semibold">Fallback custom form (API path)</h3>
          <p className="mt-2 text-sm text-zinc-300">
            Use this while testing custom validation and contact API behavior.
          </p>
          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <input
              required
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white"
              placeholder="First name"
              value={formInput.firstName}
              onChange={(event) => setFormInput((prev) => ({ ...prev, firstName: event.target.value }))}
            />
            <input
              required
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white"
              placeholder="Last name"
              value={formInput.lastName}
              onChange={(event) => setFormInput((prev) => ({ ...prev, lastName: event.target.value }))}
            />
            <input
              required
              type="email"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white"
              placeholder="Email address"
              value={formInput.email}
              onChange={(event) => setFormInput((prev) => ({ ...prev, email: event.target.value }))}
            />
            <input
              required
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white"
              placeholder="Phone number"
              value={formInput.phone}
              onChange={(event) => setFormInput((prev) => ({ ...prev, phone: event.target.value }))}
            />
            <textarea
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white"
              placeholder="Anything you'd like us to know?"
              value={formInput.notes}
              onChange={(event) => setFormInput((prev) => ({ ...prev, notes: event.target.value }))}
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-sky-500 px-4 py-3 font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
            {message ? <p className="text-sm text-zinc-200">{message}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}
