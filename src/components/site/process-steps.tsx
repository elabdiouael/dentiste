import { getDictionary, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/ui/animations/reveal";
import { StepCard } from "@/components/ui/cards/step-card";

export function ProcessSteps({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {t.services.steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.08} effect="scale">
          <StepCard index={i} title={s.title} text={s.text} />
        </Reveal>
      ))}
    </div>
  );
}
