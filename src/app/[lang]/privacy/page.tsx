import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/animations/reveal";
import { SpotlightCard } from "@/components/ui/cards/spotlight-card";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: getDictionary(lang).privacy.title, alternates: { canonical: `/${lang}/privacy` } };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).privacy;
  return (
    <>
      <PageHero eyebrow={getDictionary(lang).footer.privacy} title={t.title} subtitle={t.intro} />
      <section className="container-x max-w-3xl pb-24">
        <div className="space-y-4">
          {t.sections.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i, 3) * 0.05}>
              <SpotlightCard lift={false} className="p-7">
                <h2 className="text-lg font-extrabold">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
