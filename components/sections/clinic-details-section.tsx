import { SectionShell } from "@/components/ui/section-shell";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface ClinicDetailsSectionProps {
  template: DentalTemplateDefinition;
}

export function ClinicDetailsSection({ template }: ClinicDetailsSectionProps) {
  const { clinicProfile } = template;
  const hasSocials = clinicProfile.socialLinks && Object.values(clinicProfile.socialLinks).some(Boolean);
  const hasLocation = clinicProfile.location?.lat && clinicProfile.location?.lng;

  return (
    <SectionShell title="Clinic details">
      <div className={`grid gap-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 ${hasLocation ? "md:grid-cols-2" : ""}`}>
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-zinc-900">{clinicProfile.practiceName}</h3>
            {clinicProfile.practiceDescription && (
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{clinicProfile.practiceDescription}</p>
            )}
            
            <div className="mt-4 space-y-2 text-zinc-700">
              <p>
                <span className="font-semibold text-zinc-950">Address:</span> {clinicProfile.practiceAddress}
                {clinicProfile.practicePostcode && `, ${clinicProfile.practicePostcode}`}
                {`, ${clinicProfile.practiceCity}`}
              </p>
              <p>
                <span className="font-semibold text-zinc-950">Phone:</span>{" "}
                <a href={`tel:${clinicProfile.practicePhone.replace(/\s+/g, "")}`} className="hover:underline text-cyan-600 font-medium">
                  {clinicProfile.practicePhone}
                </a>
              </p>
              {clinicProfile.practiceEmail && (
                <p>
                  <span className="font-semibold text-zinc-950">Email:</span>{" "}
                  <a href={`mailto:${clinicProfile.practiceEmail}`} className="hover:underline text-cyan-600">
                    {clinicProfile.practiceEmail}
                  </a>
                </p>
              )}
              {clinicProfile.practiceWebsite && (
                <p>
                  <span className="font-semibold text-zinc-950">Website:</span>{" "}
                  <a href={clinicProfile.practiceWebsite} target="_blank" rel="noopener noreferrer" className="hover:underline text-cyan-600">
                    {clinicProfile.practiceWebsite.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
              <p>
                <span className="font-semibold text-zinc-950">Procedures:</span> {clinicProfile.proceduresOffered}
              </p>
              <p>
                <span className="font-semibold text-zinc-950">Financing:</span> {clinicProfile.financingOptions}
              </p>
            </div>
          </div>

          {hasSocials && (
            <div className="border-t border-zinc-200 pt-4">
              <h4 className="text-sm font-semibold text-zinc-700 uppercase tracking-wider">Connect With Us</h4>
              <div className="mt-3 flex gap-3">
                {clinicProfile.socialLinks?.facebook && (
                  <a
                    href={clinicProfile.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-zinc-600 hover:bg-cyan-600 hover:text-white transition-colors"
                    aria-label="Facebook"
                  >
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                    </svg>
                  </a>
                )}
                {clinicProfile.socialLinks?.instagram && (
                  <a
                    href={clinicProfile.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-zinc-600 hover:bg-cyan-600 hover:text-white transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                )}
                {clinicProfile.socialLinks?.x && (
                  <a
                    href={clinicProfile.socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-zinc-600 hover:bg-cyan-600 hover:text-white transition-colors"
                    aria-label="X"
                  >
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {hasLocation && (
          <div className="h-[250px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 md:h-full min-h-[250px]">
            <iframe
              src={`https://maps.google.com/maps?q=${clinicProfile.location!.lat},${clinicProfile.location!.lng}&z=15&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              title={`${clinicProfile.practiceName} Location Map`}
            />
          </div>
        )}
      </div>
    </SectionShell>
  );
}
