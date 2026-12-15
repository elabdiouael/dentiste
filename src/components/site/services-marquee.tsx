import { getServices } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { Marquee } from "@/components/ui/animations/marquee";
import { ServiceIcon } from "./icons";

export async function ServicesMarquee({ locale }: { locale: Locale }) {
  const services = await getServices();
  return (
    <div className="border-y border-ink/5 bg-white py-5">
      <Marquee duration={45}>
        {services.map((s) => (
          <span key={s.id} className="group flex items-center gap-3 text-lg font-bold whitespace-nowrap text-ink/70 transition-colors duration-300 hover:text-ink">
            <ServiceIcon name={s.icon} className="size-5 text-brand-500 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12" />
            {pick(s, "name", locale)}
            <span className="ms-7 size-1.5 rounded-full bg-accent-500/60 transition-transform duration-500 group-hover:scale-150" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
