import { CalendarCheck, Phone } from "lucide-react";
import { telHref } from "@/lib/utils";
import { Button } from "@/components/ui/buttons/button";
import styles from "./mobile-cta.module.css";

export function MobileCta({ locale, phone, labels }: { locale: string; phone: string; labels: { call: string; book: string } }) {
  return (
    <div className={styles.bar}>
      <a href={telHref(phone)} className={styles.call}>
        <Phone className={styles.callIcon} /> {labels.call}
      </a>
      <Button href={`/${locale}/booking`} size="sm" icon={<CalendarCheck />} className="flex-[1.6] py-3">
        {labels.book}
      </Button>
    </div>
  );
}
