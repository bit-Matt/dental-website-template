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
            className="rounded-xl border border-zinc-200 bg-white p-5 open:border-sky-300 open:bg-sky-50/40"
          >
            <summary className="cursor-pointer text-base font-semibold text-zinc-900">{faq.question}</summary>
            <p className="mt-3 text-sm leading-6 text-zinc-700">{faq.answer}</p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
