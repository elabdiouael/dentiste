import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { getOpeningHours, getSettings } from "@/lib/content";
import { getDictionary, pick, type Locale } from "@/lib/i18n";
import { telHref, whatsappLink } from "@/lib/utils";
import { HoursList } from "./hours-list";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { CopyrightYear } from "./copyright-year";
import { IconButton } from "@/components/ui/buttons/icon-button";
import { FooterLink } from "@/components/ui/navigation/footer-link";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { NoiseOverlay } from "@/components/ui/backgrounds/noise-overlay";

export async function Footer({ locale }: { locale: Locale }) {
  const [settings, hours] = await Promise.all([getSettings(), getOpeningHours()]);
  const t = getDictionary(locale);
  const links = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/services`, label: t.nav.services },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/gallery`, label: t.nav.gallery },
    { href: `/${locale}/reviews`, label: t.nav.reviews },
    { href: `/${locale}/contact`, label: t.nav.contact },
    { href: `/${locale}/booking`, label: t.nav.book },
  ];
  return (
    <footer className="relative isolate overflow-hidden bg-ink pb-28 text-white lg:pb-10">
      <AuroraBackground tone="dark" />
      <NoiseOverlay />
      <div className="container-x relative grid gap-12 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-flex rounded-3xl bg-white p-4 transition duration-500 hover:-rotate-2 hover:scale-105">
            <Image src="/images/logo.png" alt={settings.clinicName} width={180} height={100} sizes="110px" className="h-14 w-auto" />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{t.footer.tagline}</p>
          <div className="mt-6 flex gap-2">
            {settings.instagram && (
              <IconButton href={`https://www.instagram.com/${settings.instagram}/`} target="_blank" rel="noopener" label="Instagram" tone="dark" brand="#e1306c">
                <InstagramIcon />
              </IconButton>
            )}
            {settings.facebook && (
              <IconButton href={settings.facebook} target="_blank" rel="noopener" label="Facebook" tone="dark" brand="#1877f2">
                <FacebookIcon />
              </IconButton>
            )}
            {settings.whatsapp && (
              <IconButton href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener" label="WhatsApp" tone="dark" brand="#25d366">
                <WhatsAppIcon />
              </IconButton>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase">{t.footer.explore}</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase">{t.footer.visit}</h3>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" />
              <span>{pick(settings, "address", locale)}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" />
              <a href={telHref(settings.phone)} className="transition hover:text-white" dir="ltr">{settings.phone}</a>
            </li>
            {settings.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-400" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
              </li>
            )}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase">{t.hours.title}</h3>
          <div className="mt-3">
            <HoursList hours={hours} dict={t.hours} invert />
          </div>
        </div>
      </div>

      <div className="container-x relative mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
        <p>
          © <CopyrightYear /> {settings.clinicName}. {t.footer.rights}
        </p>
        <div className="flex gap-5">
          <FooterLink href={`/${locale}/privacy`}>{t.footer.privacy}</FooterLink>
          <FooterLink href="/admin" prefetch={false}>{t.footer.staff}</FooterLink>
        </div>
      </div>
    </footer>
  );
}
