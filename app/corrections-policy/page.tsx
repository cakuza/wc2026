import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corrections Policy — WorldCupMatchDay",
  description:
    "Corrections policy for WorldCupMatchDay, detailing our commitment to accuracy and how to report match data errors.",
  alternates: { canonical: "https://www.worldcupmatchday.com/corrections-policy" },
};

export default function CorrectionsPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <p className="mb-2 font-heading text-sm font-bold tracking-[0.3em] text-accentText">
        ACCURACY
      </p>
      <h1 className="mb-6 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        CORRECTIONS POLICY
      </h1>

      <div className="space-y-5 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Our Commitment to Accuracy
          </h2>
          <p>
            At WorldCupMatchDay, we strive for zero errors in our published scores, qualification registries, schedules, and statistics across both the 2026 World Cup archive and our 2027 Women&apos;s World Cup Brazil coverage. When upstream provider latency or official adjustments create discrepancies, we are committed to correcting any inaccuracies promptly and transparently.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Correction Protocols
          </h2>
          <p>
            When a data inconsistency is identified, we verify the correction against canonical tournament resources. Verified corrections are updated directly in our structured data repository. Changes take effect across our pages in the next verified rebuild, data-sync cycle or reviewed release.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            How to Report an Error
          </h2>
          <p>
            If you detect a mistake—such as an incorrect score line, a missing goal scorer, or an incorrect venue—please email us at{" "}
            <a href="mailto:worldcupmatchday@proton.me" className="text-accentText underline">
              worldcupmatchday@proton.me
            </a>
            . To help us process the correction quickly, please specify the match (teams and date), the precise error, and a link to an official or reputable broadcast source supporting the correction.
          </p>
        </section>

        <p className="text-xs text-faint">
          Last updated: 6 December 2026.
        </p>
      </div>
    </div>
  );
}
