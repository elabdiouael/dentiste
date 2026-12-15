import Image from "next/image";
import { CalendarCheck, Phone } from "lucide-react";
import { getSettings } from "@/lib/content";
import { getDictionary, type Locale } from "@/lib/i18n";
import { telHref } from "@/lib/utils";
import { Reveal } from "@/components/ui/animations/reveal";
import { SplitText } from "@/components/ui/animations/split-text";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { NoiseOverlay } from "@/components/ui/backgrounds/noise-overlay";
import { InteractiveBackground } from "@/components/ui/interactive-background/interactive-background";
import { Button } from "@/components/ui/buttons/button";

export async function CtaBand({ locale }: { locale: Locale }) {
  const settings = await getSettings();
  const t = getDictionary(locale);
  return (
    <section className="container-x py-20 sm:py-28">
      <Reveal effect="scale" y={40}>
        <div className="relative isolate overflow-hidden rounded-5xl bg-brand-950 px-6 py-16 text-center sm:px-16 sm:py-24" data-spotlight="">
          <Image src="/images/cases/case-05.jpg" alt="" fill className="-z-20 object-cover opacity-20" sizes="100vw" />
          <div className="absolute inset-0 -z-20 bg-gradient-to-br from-brand-950 via-brand-950/90 to-brand-700/70" />
          <AuroraBackground tone="dark" />
          <InteractiveBackground tone="dark" />
          <NoiseOverlay />
          <h2 className="h-section mx-auto max-w-3xl text-white">
            <SplitText text={t.cta.title} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{t.cta.text}</p>
          </Reveal>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={`/${locale}/booking`} variant="light" size="lg" icon={<CalendarCheck />} arrow magnetic>
              {t.common.bookNow}
            </Button>
            <Button href={telHref(settings.phone)} variant="outline-invert" size="lg" icon={<Phone />} magnetic>
              <span dir="ltr">{settings.phone}</span>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
