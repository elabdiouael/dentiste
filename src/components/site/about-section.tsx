import Image from "next/image";
import { Ear, Crosshair, Armchair } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/ui/animations/reveal";
import { SplitText } from "@/components/ui/animations/split-text";
import { Eyebrow } from "@/components/ui/badges/eyebrow";
import { CheckCard } from "@/components/ui/cards/check-card";
import { PillarCard } from "@/components/ui/cards/pillar-card";
import { ParallaxImage } from "@/components/ui/media/parallax-image";

const PILLAR_ICONS = [Ear, Crosshair, Armchair];

export function AboutSection({ locale, full = false }: { locale: Locale; full?: boolean }) {
  const t = getDictionary(locale);
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative" effect="left">
        <ParallaxImage className="aspect-[4/4.4] rounded-5xl shadow-lift">
          <Image src="/images/prosthesis.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </ParallaxImage>
        <Reveal effect="scale" delay={0.15} className="absolute -end-4 -bottom-6 w-1/2 sm:-end-8">
          <ParallaxImage tilt={10} className="aspect-[4/3] rounded-4xl border-[6px] border-sand shadow-lift">
            <Image src="/images/cases/case-06.jpg" alt="" fill sizes="25vw" className="object-cover" />
          </ParallaxImage>
        </Reveal>
      </Reveal>
      <div>
        <Reveal effect="scale">
          <Eyebrow>{t.about.eyebrow}</Eyebrow>
        </Reveal>
        <h2 className="h-section mt-4">
          <SplitText text={t.about.title} />
        </h2>
        <Reveal delay={0.05}>
          <p className="lead mt-6">{t.about.p1}</p>
          {full && <p className="lead mt-4">{t.about.p2}</p>}
        </Reveal>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {t.about.points.map((p, i) => (
            <Reveal key={p} as="li" delay={0.05 + i * 0.05} effect="left">
              <CheckCard as="div">{p}</CheckCard>
            </Reveal>
          ))}
        </ul>
      </div>
      {full && (
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
          {t.about.pillars.map((p, i) => {
            const Icon = PILLAR_ICONS[i]!;
            return (
              <Reveal key={p.title} delay={i * 0.08} effect="scale">
                <PillarCard icon={<Icon strokeWidth={1.6} />} title={p.title} text={p.text} />
              </Reveal>
            );
          })}
        </div>
      )}
    </div>
  );
}
