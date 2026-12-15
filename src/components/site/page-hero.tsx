import { Reveal } from "@/components/ui/animations/reveal";
import { SplitText } from "@/components/ui/animations/split-text";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { InteractiveBackground } from "@/components/ui/interactive-background/interactive-background";
import { Eyebrow } from "@/components/ui/badges/eyebrow";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16" data-spotlight="">
      <AuroraBackground />
      <InteractiveBackground />
      <div className="container-x">
        <Reveal now effect="scale">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <h1 className="h-display mt-5 max-w-4xl">
          <SplitText text={title} now delay={0.05} />
        </h1>
        {subtitle && (
          <Reveal now delay={0.3} effect="blur">
            <p className="lead mt-5 max-w-2xl">{subtitle}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
