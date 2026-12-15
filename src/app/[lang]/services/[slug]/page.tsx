import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, Clock, Phone } from "lucide-react";
import { getGallery, getServices, getSettings } from "@/lib/content";
import { DEFAULT_SERVICES } from "@/lib/setup/defaults";
import { getDictionary, hasLocale, locales, pick } from "@/lib/i18n";
import { telHref } from "@/lib/utils";
import { ServiceIcon } from "@/components/site/icons";
import { Reveal } from "@/components/ui/animations/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { SplitText } from "@/components/ui/animations/split-text";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { InteractiveBackground } from "@/components/ui/interactive-background/interactive-background";
import { Button } from "@/components/ui/buttons/button";
import { SpotlightCard } from "@/components/ui/cards/spotlight-card";
import { MiniServiceCard } from "@/components/ui/cards/mini-service-card";

export async function generateStaticParams() {
  const services = await getServices();
  // First deploy: the database is still empty until the setup screen runs.
  const slugs = services.length ? services.map((s) => s.slug) : DEFAULT_SERVICES.map((s) => s.slug);
  return locales.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

async function load(slug: string) {
  const services = await getServices();
  return { service: services.find((s) => s.slug === slug), services };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const { service } = await load(slug);
  if (!service) return {};
  return {
    title: pick(service, "name", lang),
    description: pick(service, "summary", lang),
    alternates: { canonical: `/${lang}/services/${slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const { service, services } = await load(slug);
  if (!service) notFound();
  const [settings, gallery] = await Promise.all([getSettings(), getGallery()]);
  const t = getDictionary(lang);
  const cases = gallery.filter((g) => g.serviceId === service.id).slice(0, 3);
  const others = services.filter((s) => s.id !== service.id).slice(0, 4);
  const body = pick(service, "body", lang).split(/\n{2,}/).filter(Boolean);

  return (
    <>
      <section className="relative isolate pt-32 pb-16 sm:pt-40" data-spotlight="">
        <AuroraBackground />
        <InteractiveBackground />
        <div className="container-x">
          <Link href={`/${lang}/services`} className="group inline-flex items-center gap-2 text-sm font-bold text-ink/50 transition hover:text-ink">
            <ArrowLeft className="size-4 transition duration-300 group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1" /> {t.nav.services}
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <Reveal now className="lg:col-span-7">
              <span className="flex size-16 animate-float items-center justify-center rounded-3xl bg-white text-brand-600 shadow-lift">
                <ServiceIcon name={service.icon} className="size-7" strokeWidth={1.7} />
              </span>
              <h1 className="h-display mt-8">
                <SplitText text={pick(service, "name", lang)} now delay={0.05} />
              </h1>
              <p className="lead mt-6 max-w-2xl text-xl">{pick(service, "summary", lang)}</p>
              <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-ink/80">
                {body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal now delay={0.08} className="lg:col-span-5">
              <SpotlightCard lift={false} tilt={3} className="sticky top-28 p-7">
                <p className="flex items-center gap-2 text-sm text-ink/50">
                  <Clock className="size-4" /> {t.services.duration}
                </p>
                <p className="mt-1 text-3xl font-extrabold">~{service.durationMin} {t.common.minutes}</p>
                <div className="mt-6 flex flex-col gap-3">
                  {service.bookable && (
                    <Button href={`/${lang}/booking?service=${service.slug}`} size="lg" icon={<CalendarCheck />} arrow block>
                      {t.services.bookThis}
                    </Button>
                  )}
                  <Button href={telHref(settings.phone)} variant="outline" size="lg" icon={<Phone />} block>
                    <span dir="ltr">{settings.phone}</span>
                  </Button>
                </div>
                {cases.length > 0 && (
                  <div className="mt-8 grid grid-cols-3 gap-2">
                    {cases.map((c) => (
                      <Link key={c.id} href={`/${lang}/gallery`} className="group relative aspect-square overflow-hidden rounded-2xl transition duration-500 hover:-rotate-3 hover:shadow-lift" data-cursor="view">
                        <Image src={c.image} alt={pick(c, "title", lang)} fill sizes="120px" className="object-cover transition duration-700 group-hover:scale-115" />
                      </Link>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <h2 className="text-2xl font-extrabold">
          <SplitText text={t.services.otherServices} />
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06} effect="scale">
              <MiniServiceCard href={`/${lang}/services/${s.slug}`} icon={s.icon} title={pick(s, "name", lang)} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand locale={lang} />
    </>
  );
}
