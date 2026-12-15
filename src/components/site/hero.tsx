import Image from "next/image";
import { CalendarCheck, Phone, ScanLine, Siren, Sparkles } from "lucide-react";
import { getOpeningHours, getReviews, getSettings } from "@/lib/content";
import { getDictionary, type Locale } from "@/lib/i18n";
import { telHref } from "@/lib/utils";
import { Reveal } from "@/components/ui/animations/reveal";
import { SplitText } from "@/components/ui/animations/split-text";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { InteractiveBackground } from "@/components/ui/interactive-background/interactive-background";
import { Eyebrow } from "@/components/ui/badges/eyebrow";
import { RotatingBadge } from "@/components/ui/badges/rotating-badge";
import { Button } from "@/components/ui/buttons/button";
import { FloatingChip } from "@/components/ui/cards/floating-chip";
import { ParallaxImage } from "@/components/ui/media/parallax-image";
import { GoogleIcon, Stars } from "./icons";
import { OpenStatus } from "./open-status";

export async function Hero({ locale }: { locale: Locale }) {
  const [settings, hours, reviews] = await Promise.all([getSettings(), getOpeningHours(), getReviews()]);
  const t = getDictionary(locale);
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 5;
  const titleA = t.hero.titleA.split(/\s+/).length;

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28" data-spotlight="">
      <AuroraBackground />
      <InteractiveBackground />

      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal now effect="scale">
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
          </Reveal>
          <h1 className="h-display mt-6">
            <SplitText text={t.hero.titleA} now delay={0.05} />{" "}
            <SplitText
              text={t.hero.titleB}
              now
              delay={0.05 + titleA * 0.06}
              className="serif-accent"
              wordClassName="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text pe-[0.08em] text-transparent"
            />
          </h1>
          <Reveal now delay={0.35} effect="blur">
            <p className="lead mt-6 max-w-xl">{t.hero.subtitle}</p>
          </Reveal>
          <Reveal now delay={0.45}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={`/${locale}/booking`} size="lg" icon={<CalendarCheck />} arrow magnetic>
                {t.hero.ctaBook}
              </Button>
              <Button href={telHref(settings.phone)} variant="outline" size="lg" icon={<Phone className="text-brand-500" />} magnetic>
                <span dir="ltr">{settings.phone}</span>
              </Button>
            </div>
          </Reveal>
          <Reveal now delay={0.55}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="group flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-white shadow-soft transition duration-500 group-hover:rotate-[360deg]">
                  <GoogleIcon className="size-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-extrabold">{avg.toFixed(1)}</span>
                    <Stars rating={Math.round(avg)} />
                  </div>
                  <p className="text-xs text-ink-soft">{t.hero.ratingNote}</p>
                </div>
              </div>
              <div className="h-10 w-px bg-ink/10 max-sm:hidden" />
              <OpenStatus
                hours={hours}
                labels={{ openNow: t.common.openNow, closedNow: t.common.closedNow, opensAt: t.common.opensAt, closesAt: t.common.closesAt }}
              />
            </div>
          </Reveal>
        </div>

        <Reveal now delay={0.1} effect="zoom" y={40} className="relative lg:col-span-6">
          <ParallaxImage tilt={5} className="aspect-[4/3.4] rounded-5xl bg-brand-100 shadow-lift sm:aspect-[4/3.2]" overlay={<div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/50 to-transparent" />}>
            <Image src="/images/team.jpg" alt={t.about.teamCaption} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_30%]" />
          </ParallaxImage>

          <RotatingBadge text={t.hero.eyebrow} icon={<Sparkles />} className="absolute -top-8 start-4 z-10 sm:-top-12 sm:start-8" />
          <FloatingChip icon={<Siren />} label={t.hero.chipB} accent="accent" className="absolute -start-5 bottom-16 hidden sm:flex" />
          <FloatingChip icon={<ScanLine />} label={t.hero.chipC} delay={1.5} className="absolute -end-4 -top-5 hidden sm:flex" />
          <FloatingChip icon={<CalendarCheck />} label={t.hero.chipA} href={`/${locale}/booking`} tone="dark" float={false} className="absolute -bottom-6 end-6" />
        </Reveal>
      </div>
    </section>
  );
}
