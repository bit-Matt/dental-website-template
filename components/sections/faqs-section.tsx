import { SectionShell } from "@/components/ui/section-shell";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface FaqsSectionProps {
  template: DentalTemplateDefinition;
}

export function FaqsSection({ template }: FaqsSectionProps) {
  return (
    <SectionShell id="faqs" title="FAQs" subtitle="Answers to common questions before your first consultation.">
      <div className="space-y-3">
        {template.faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border border-zinc-200 bg-white p-5 transition-all duration-300 open:border-sky-300 open:bg-sky-50/20 open:shadow-sm"
          >
            <summary className="flex cursor-pointer items-center justify-between text-base font-semibold text-zinc-900 list-none [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-transform duration-300 group-open:rotate-45 group-open:bg-sky-100 group-open:text-sky-600">
                <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-zinc-700 transition-opacity duration-300 opacity-0 group-open:opacity-100">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
