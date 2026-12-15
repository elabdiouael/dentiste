import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { getOpeningHours, getSettings } from "@/lib/content";
import { getDictionary, pick, type Locale } from "@/lib/i18n";
import { telHref, whatsappLink } from "@/lib/utils";
import { HoursList } from "./hours-list";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { OpenStatus } from "./open-status";
import { Reveal } from "@/components/ui/animations/reveal";
import { Button } from "@/components/ui/buttons/button";
import { InfoRow } from "@/components/ui/cards/info-row";
import { SpotlightCard } from "@/components/ui/cards/spotlight-card";

export async function VisitSection({ locale }: { locale: Locale }) {
  const [s, hours] = await Promise.all([getSettings(), getOpeningHours()]);
  const t = getDictionary(locale);
  const mapQuery = encodeURIComponent("Cabinet Dentaire Dr. Akram Lefrarni Oujda");
  const directions = s.mapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${s.latitude},${s.longitude}`;

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <Reveal className="lg:col-span-3" effect="left">
        <div className="group relative h-full min-h-[22rem] overflow-hidden rounded-4xl border border-ink/5 bg-mist shadow-soft transition duration-700 hover:shadow-lift">
          <iframe
            title="Google Maps"
            src={`https://www.google.com/maps?q=${mapQuery}&z=16&output=embed&hl=${locale}`}
            className="absolute inset-0 size-full grayscale-[40%] transition duration-700 group-hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <Button href={directions} target="_blank" rel="noopener" variant="dark" size="sm" icon={<Navigation />} arrow magnetic className="absolute end-4 bottom-4">
            {t.common.directions}
          </Button>
        </div>
      </Reveal>
      <Reveal delay={0.08} className="lg:col-span-2" effect="right">
        <SpotlightCard lift={false} className="flex h-full flex-col p-7">
          <OpenStatus hours={hours} labels={{ openNow: t.common.openNow, closedNow: t.common.closedNow, opensAt: t.common.opensAt, closesAt: t.common.closesAt }} />
          <ul className="mt-6 space-y-5 text-sm">
            <InfoRow icon={<MapPin />} label={t.contact.address}>
              {pick(s, "address", locale)}
            </InfoRow>
            <InfoRow icon={<Phone />} label={t.contact.phone}>
              <a href={telHref(s.phone)} dir="ltr">{s.phone}</a>
            </InfoRow>
            {s.email && (
              <InfoRow icon={<Mail />} label={t.contact.email}>
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </InfoRow>
            )}
          </ul>
          <div className="mt-6 border-t border-ink/5 pt-4">
            <p className="text-xs font-bold tracking-widest text-ink/40 uppercase">{t.hours.title}</p>
            <HoursList hours={hours} dict={t.hours} />
          </div>
          <div className="mt-auto flex gap-2 pt-6">
            {s.whatsapp && (
              <Button href={whatsappLink(s.whatsapp)} target="_blank" rel="noopener" variant="whatsapp" size="sm" icon={<WhatsAppIcon />} className="flex-1">
                {t.common.whatsapp}
              </Button>
            )}
            {s.instagram && (
              <Button href={`https://www.instagram.com/${s.instagram}/`} target="_blank" rel="noopener" variant="outline" size="sm" icon={<InstagramIcon />} className="flex-1">
                @{s.instagram}
              </Button>
            )}
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
