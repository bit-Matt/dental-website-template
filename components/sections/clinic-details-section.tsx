import { SectionShell } from "@/components/ui/section-shell";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface ClinicDetailsSectionProps {
  template: DentalTemplateDefinition;
}

export function ClinicDetailsSection({ template }: ClinicDetailsSectionProps) {
  const { clinicProfile } = template;

  return (
    <SectionShell title="Clinic details">
      <div className="grid gap-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold">{clinicProfile.practiceName}</h3>
          <p className="mt-2 text-zinc-700">{clinicProfile.practiceTagline}</p>
          <p className="mt-4 text-zinc-700">{clinicProfile.practiceAddress}</p>
          <p className="text-zinc-700">
            {clinicProfile.practiceCity}, {clinicProfile.practiceState}
          </p>
        </div>
        <div>
          <p className="text-zinc-700">
            <span className="font-semibold">Phone:</span> {clinicProfile.practicePhone}
          </p>
          <p className="mt-2 text-zinc-700">
            <span className="font-semibold">Procedures:</span> {clinicProfile.proceduresOffered}
          </p>
          <p className="mt-2 text-zinc-700">
            <span className="font-semibold">Financing:</span> {clinicProfile.financingOptions}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
