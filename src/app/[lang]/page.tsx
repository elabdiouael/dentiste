import { ShieldCheck, Sparkles, Syringe } from "lucide-react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { Hero } from "@/components/site/hero";
import { ServicesMarquee } from "@/components/site/services-marquee";
import { ServicesGrid } from "@/components/site/services-grid";
import { SectionHeading } from "@/components/ui/typography/section-heading";
import { GallerySection } from "@/components/site/gallery-section";
import { AboutSection } from "@/components/site/about-section";
import { ProcessSteps } from "@/components/site/process-steps";
import { ReviewsMarquee } from "@/components/site/reviews";
import { VisitSection } from "@/components/site/visit-section";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal } from "@/components/ui/animations/reveal";
import { Button } from "@/components/ui/buttons/button";
import { HighlightCard } from "@/components/ui/cards/highlight-card";
import { NoiseOverlay } from "@/components/ui/backgrounds/noise-overlay";
import { InteractiveBackground } from "@/components/ui/interactive-background/interactive-background";

const HIGHLIGHT_ICONS = [Syringe, Sparkles, ShieldCheck];

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Hero locale={lang} />
      <ServicesMarquee locale={lang} />

      {/* Highlights */}
      <section className="container-x py-20 sm:py-24">
        <div className="grid gap-4 md:grid-cols-3">
          {t.highlights.map((h, i) => {
            const Icon = HIGHLIGHT_ICONS[i]!;
            return (
              <Reveal key={h.title} delay={i * 0.08} effect="scale">
                <HighlightCard icon={<Icon />} title={h.title} text={h.text} />
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services */}
      <section className="container-x pb-20 sm:pb-28">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
          <Reveal effect="right">
            <Button href={`/${lang}/services`} variant="outline" arrow magnetic className="shrink-0">
              {t.common.seeAll}
            </Button>
          </Reveal>
        </div>
        <ServicesGrid locale={lang} limit={6} />
      </section>

      {/* Results */}
      <section className="overflow-hidden bg-white py-20 sm:py-28">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} subtitle={t.gallery.subtitle} />
            <Reveal effect="right">
              <Button href={`/${lang}/gallery`} variant="dark" arrow magnetic className="shrink-0">
                {t.common.seeAll}
              </Button>
            </Reveal>
          </div>
          <GallerySection locale={lang} variant="rail" />
        </div>
      </section>

      {/* About */}
      <section className="container-x py-20 sm:py-28">
        <AboutSection locale={lang} />
      </section>

      {/* Process */}
      <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-28" data-spotlight="">
        <InteractiveBackground tone="dark" />
        <NoiseOverlay />
        <div className="container-x relative">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.whyTitle} invert className="mb-12" />
          <ProcessSteps locale={lang} />
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 sm:py-28">
        <div className="container-x mb-12">
          <SectionHeading eyebrow={t.reviews.eyebrow} title={t.reviews.title} subtitle={t.reviews.subtitle} align="center" />
        </div>
        <ReviewsMarquee locale={lang} />
      </section>

      {/* Visit */}
      <section className="container-x pb-8">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} className="mb-12" />
        <VisitSection locale={lang} />
      </section>

      <CtaBand locale={lang} />
    </>
  );
}
