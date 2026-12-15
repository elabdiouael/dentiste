"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { cx } from "@/lib/cx";
import { telHref } from "@/lib/phone";
import type { Dictionary, Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { NavLink } from "@/components/ui/navigation/nav-link";
import { MobileMenu } from "@/components/ui/navigation/mobile-menu";
import { MenuToggle } from "@/components/ui/buttons/menu-toggle";
import styles from "./header.module.css";

export function Header({ locale, nav, phone, announcement }: { locale: Locale; nav: Dictionary["nav"]; phone: string; announcement?: string | null }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const links = [
    { href: `/${locale}/services`, label: nav.services },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/gallery`, label: nav.gallery },
    { href: `/${locale}/reviews`, label: nav.reviews },
    { href: `/${locale}/contact`, label: nav.contact },
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        {announcement && !scrolled && (
          <p className="mx-auto mb-2 max-w-7xl rounded-full bg-ink px-4 py-2 text-center text-xs font-semibold text-white">{announcement}</p>
        )}
        <div
          className={cx(
            styles.bar,
            "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-3 py-2 sm:px-4",
            (scrolled || open) && styles.scrolled,
          )}
        >
          <Link href={`/${locale}`} className={cx(styles.logo, "relative flex shrink-0 items-center ps-2")} aria-label="Accueil" data-fx="touch">
            <Image
              src="/images/logo.png"
              alt="Dr. Akram Lefrarni — Cabinet dentaire spécialisé"
              width={180}
              height={100}
              sizes="90px"
              loading="eager"
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {links.map((l) => (
              <NavLink key={l.href} href={l.href} active={isActive(l.href)}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} className="hidden sm:flex" />
            <a
              href={telHref(phone)}
              className={cx(styles.phone, "hidden md:grid")}
              aria-label={nav.call}
              data-magnetic="0.4"
              data-fx="touch"
            >
              <Phone className="size-4" />
            </a>
            <Link
              href={`/${locale}/booking`}
              className={cx(styles.book, "hidden sm:inline-flex")}
              data-magnetic="0.25"
              data-fx="touch"
            >
              <span className={styles.bookLabel}>{nav.book}</span>
              <span className={styles.bookArrow}>
                <ArrowUpRight className="size-4 rtl:-scale-x-100" />
              </span>
            </Link>
            <MenuToggle open={open} onToggle={() => setOpen((v) => !v)} labels={{ open: nav.menu, close: nav.close }} className="lg:hidden" />
          </div>
        </div>
      </header>

      <MobileMenu
        open={open}
        links={[{ href: `/${locale}`, label: nav.home }, ...links]}
        activeHref={[...links].reverse().find((l) => isActive(l.href))?.href ?? (pathname === `/${locale}` ? `/${locale}` : undefined)}
        footer={
          <>
            <Link href={`/${locale}/booking`} className="rounded-full bg-brand-500 py-4 text-center text-base font-bold text-white shadow-glow transition active:scale-95">
              {nav.book}
            </Link>
            <a href={telHref(phone)} className="flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-white py-4 text-base font-bold transition active:scale-95">
              <Phone className="size-4" /> <span dir="ltr">{phone}</span>
            </a>
            <LanguageSwitcher locale={locale} className="mx-auto mt-4 flex w-fit" />
          </>
        }
      />
    </>
  );
}
