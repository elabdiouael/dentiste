import { getServices } from "@/lib/content";
import { getDictionary, pick, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/ui/animations/reveal";
import { ServiceCard } from "@/components/ui/cards/service-card";

export async function ServicesGrid({ locale, limit }: { locale: Locale; limit?: number }) {
  const all = await getServices();
  const services = limit ? all.slice(0, limit) : all;
  const t = getDictionary(locale);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <Reveal key={s.id} delay={(i % 3) * 0.08} effect="scale">
          <ServiceCard
            href={`/${locale}/services/${s.slug}`}
            icon={s.icon}
            title={pick(s, "name", locale)}
            summary={pick(s, "summary", locale)}
            duration={`~${s.durationMin} ${t.common.minutes}`}
            index={i}
            featured={s.featured && i < 2}
          />
        </Reveal>
      ))}
    </div>
  );
}
