# Project: dentiste
_llm_extractor v3.0 · 2026-12-15 15:01 · 45 files · ~14,718 tokens_

> **How to read:** comments and import/using/package lines are stripped; files marked `[sig]` show signatures only: `{ … }` / `...` = body omitted; `[omitted]` = exists in the project but left out (token budget); `***` = redacted secret.

## Overview
**Stack:** Next.js 16, React 19, Tailwind, Prisma, TypeScript, Zod
**Files:** tsx 99, ts 46, css 31, md 4, js 3, json 2, bash 1, yaml 1, prisma 1, toml 1, sql 1
**Manifests:**
- `package.json` — scripts: dev=`next dev` | build=`prisma generate && node scripts/db-migrate.mjs && next build` | build:local=`prisma generate && next build` | start=`next start` | lint=`eslint` | typecheck=`tsc --noEmit` | postinstall=`prisma generate` | db:migrate=`prisma migrate dev` | db:deploy=`node scripts/db-migrate.mjs` | db:seed=`tsx prisma/seed.ts` | db:studio=`prisma studio` · deps: @prisma/client@6.19.3, @vercel/blob@2.9.0, bcryptjs@3.0.3, clsx@2.1.1, date-fns@4.4.0, date-fns-tz@3.2.0, lucide-react@1.91.0, next@16.5.1, react@19.3.1, react-dom@19.3.1, server-only@0.0.1, tailwind-merge@3.7.3, zod@4.6.7 · devDeps: @tailwindcss/turbopack, @types/bcryptjs, @types/node, @types/react, @types/react-dom, eslint, eslint-config-next, prisma, tailwindcss, tsx, typescript

### Front routes
- pages: `/[lang]` · `/[lang]/about` · `/[lang]/booking` · `/[lang]/contact` · `/[lang]/gallery` · `/[lang]/privacy` · `/[lang]/reviews` · `/[lang]/services` · `/[lang]/services/[slug]` · `/admin` · `/admin/activity` · `/admin/appointments` · `/admin/appointments/[id]` · `/admin/appointments/new` · `/admin/gallery` · `/admin/login` · `/admin/messages` · `/admin/patients` · `/admin/patients/[id]` · `/admin/patients/new` · `/admin/profile` · `/admin/reviews` · `/admin/schedule` · `/admin/services` · `/admin/services/[id]` · `/admin/settings` · `/admin/setup` · `/admin/team`
- api: `/api/admin/patients [GET]` · `/api/admin/slots [GET]` · `/api/booking/slots [GET]` · `/api/booking/window [GET]`

### Data models
User, Session, ActivityLog, Patient, PatientNote, Appointment, Service, GalleryCase, Review, ContactMessage, OpeningHour, ClosedDay, Settings

## Structure
```
dentiste/
  .github/workflows/ (1 files omitted)
  prisma/
    migrations/ (2 files omitted)
    schema.prisma
    seed.ts [sig]
  scripts/ (1 files omitted)
  src/
    app/
      [lang]/
        about/ (1 files omitted)
        booking/ (1 files omitted)
        contact/ (1 files omitted)
        gallery/ (1 files omitted)
        privacy/ (1 files omitted)
        reviews/ (1 files omitted)
        services/
          [slug]/
            loading.tsx [sig]
            page.tsx [sig]
          page.tsx [sig]
        layout.tsx [omitted]
        not-found.tsx [omitted]
        page.tsx [omitted]
      admin/
        (panel)/
          activity/ (1 files omitted)
          appointments/ (3 files omitted)
          gallery/ (1 files omitted)
          messages/ (1 files omitted)
          patients/ (3 files omitted)
          profile/ (1 files omitted)
          reviews/ (1 files omitted)
          schedule/ (1 files omitted)
          services/
            [id]/
              page.tsx [sig]
            page.tsx [sig]
          settings/ (1 files omitted)
          team/ (1 files omitted)
          layout.tsx [omitted]
          loading.tsx [omitted]
          page.tsx [omitted]
        login/ (2 files omitted)
        setup/ (2 files omitted)
        layout.tsx [omitted]
      api/
        admin/
          patients/
            route.ts [sig]
          slots/
            route.ts [sig]
        booking/
          slots/
            route.ts [sig]
          window/
            route.ts [sig]
      … +5 files omitted
    components/
      admin/
        auth-shell.tsx [sig]
        … +10 files omitted
      site/
        services-grid.tsx [sig]
        services-marquee.tsx [sig]
        … +22 files omitted
      ui/
        animations/ (7 files omitted)
        backgrounds/ (6 files omitted)
        badges/ (2 files omitted)
        buttons/ (6 files omitted)
        cards/
          mini-service-card.tsx [sig]
          service-card.tsx [sig]
          … +20 files omitted
        cursor/ (2 files omitted)
        interactive-background/ (2 files omitted)
        media/ (2 files omitted)
        navigation/ (6 files omitted)
        typography/ (2 files omitted)
        README.md
    lib/
      actions/
        admin/
          appointments.ts [sig]
          auth.ts [sig]
          clinic.ts [sig]
          helpers.ts [sig]
          messages.ts [sig]
          patients.ts [sig]
          users.ts [sig]
          content.ts [omitted]
        public.ts [sig]
        setup.ts [sig]
      auth/
        dal.ts [sig]
        password.ts [sig]
        permissions.ts
        session.ts [sig]
      i18n/ (5 files omitted)
      setup/
        status.ts [sig]
        defaults.ts [omitted]
      db-url.mjs [sig]
      db.ts
      fonts.ts
      labels.ts
      messages.ts [sig]
      phone.ts [sig]
      seo.ts [sig]
      submit.ts [sig]
      time.ts [sig]
      upload.ts [sig]
      utils.ts [sig]
      … +5 files omitted
    proxy.ts [omitted]
  README.md
  eslint.config.mjs
  next.config.ts [sig]
  … +5 files omitted
```

## Files

### README.md
````md
# Cabinet Dentaire Spécialisé — Dr. Akram Lefrarni

Site vitrine trilingue (FR / AR / EN) + espace d'administration complet pour le cabinet dentaire du Dr. Akram Lefrarni à Oujda.

- **Site public** : accueil, soins (pages détaillées), le cabinet, résultats avant/après, avis, contact, prise de rendez-vous en ligne, mentions légales.
- **Espace admin** (`/admin`) : tableau de bord, rendez-vous (liste + semaine), patients & notes, messages, soins, galerie, avis, horaires & fermetures, paramètres, équipe & rôles, journal d'activité, profil & sessions.

## Stack

| Élément | Choix |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components / PPR, Server Actions) |
| UI | React 19, Tailwind CSS v4, Motion, Lucide |
| Base de données | PostgreSQL + Prisma 6 |
| Auth | Sessions en base (cookie httpOnly, jeton haché SHA-256), bcrypt, verrouillage après 5 échecs |
| Images | Vercel Blob (ou `public/uploads` en local) |
| Fuseau horaire | `Africa/Casablanca` (gère le passage GMT du Ramadan) |

## Rôles

| Rôle | Accès |
| --- | --- |
| **Propriétaire** (OWNER) | Tout. **Seul le propriétaire crée et gère les comptes de l'équipe.** |
| **Administrateur** (ADMIN) | Tout sauf la gestion des comptes |
| **Dentiste** (DENTIST) | Agenda, patients + dossier médical, horaires |
| **Secrétaire** (SECRETARY) | Rendez-vous, patients (sans dossier médical), messages |
| **Assistant(e)** (ASSISTANT) | Consultation de l'agenda et des patients |

La matrice complète est visible dans **Admin → Équipe & accès** et définie dans `src/lib/auth/permissions.ts`.
Le propriétaire choisit le mot de passe du membre (ou le laisse générer) et peut exiger qu'il soit changé à la première connexion.

## Mise en ligne sur Vercel (sans terminal)

1. **Importer le dépôt** dans Vercel (framework détecté automatiquement).
2. **Base de données** : Vercel → *Storage* → *Create* → **Neon (Postgres)** → connecter au projet.
   Cocher **Production** et **Preview**, puis **Redeploy**. Les variables sont ajoutées automatiquement
   (le nom exact importe peu : `DATABASE_URL`, `POSTGRES_URL`, avec ou sans préfixe — voir `src/lib/db-url.mjs`).
   Sans base connectée, le build s'arrête avec un message expliquant quoi faire.
3. **Variables d'environnement** (Settings → Environment Variables) :
   - `SETUP_KEY` : un code secret de votre choix, demandé à l'écran d'installation (recommandé).
   - `NEXT_PUBLIC_SITE_URL` : l'URL finale, ex. `https://www.drakramlefrarni.com` (optionnel au début).
   - `BLOB_READ_WRITE_TOKEN` : Vercel → *Storage* → *Blob* (pour uploader des images depuis l'admin).
4. **Deploy**. Les tables sont créées automatiquement pendant le build.
5. Ouvrir **`/admin`** → l'écran **Installation** s'affiche :
   saisir le code `SETUP_KEY`, le nom, l'e-mail et le mot de passe du propriétaire.
   Le contenu du site (soins, galerie, avis, horaires, adresse) est installé automatiquement.
   Cet écran se ferme définitivement dès que le compte propriétaire existe.
6. Le tableau de bord guide ensuite : **créer les comptes de l'équipe**, vérifier les horaires, compléter les paramètres.

## En cas de problème

Le déploiement **ne bloque jamais** à cause de la base de données :
sans base (ou base injoignable), le site public est publié avec son contenu par défaut,
et **`/admin` affiche ce qui ne va pas et comment le corriger** (base non connectée,
tables manquantes, base injoignable). Le log du build signale aussi le problème par un encadré `⚠`.

- Après avoir connecté une base ou modifié une variable : **Redeploy** (les variables ne s'appliquent qu'aux nouveaux déploiements).
- « Redeploy » sur un ancien déploiement reconstruit **l'ancien commit** : vérifier la ligne `Cloning … Commit:` du log.
- `STRICT_MIGRATIONS=1` : faire échouer le build si les migrations échouent.

## Développement local

Prérequis : Node.js 20+ et PostgreSQL.

```bash
cp .env.example .env          # puis adapter DATABASE_URL
npm install
npx prisma migrate dev        # crée les tables
npm run dev                   # puis ouvrir http://localhost:3000/admin → installation
```

Données de démonstration (optionnel, uniquement en local) : `npm run db:seed -- --demo`
ajoute des comptes (`secretaire@demo.ma`, `assistante@demo.ma`, `gestion@demo.ma`, mot de passe `Demo2027!`), des patients et des rendez-vous.

## Migration vers l'hébergement du client

Le projet est une application Next.js standard (Node.js) : il ne dépend pas de Vercel.

- **Serveur Node / VPS / hébergeur avec Node.js** :
  ```bash
  npm ci
  npm run build      # génère Prisma, applique les migrations, compile
  npm run start      # écoute sur le port 3000 (PORT=xxxx pour changer)
  ```
  À placer derrière Nginx/Apache (reverse proxy) avec HTTPS, et lancer via PM2 ou systemd.
- **Base de données** : n'importe quel PostgreSQL (Neon, Supabase, serveur du client…).
  Pour transférer les données : `pg_dump` depuis l'ancienne base puis `pg_restore` vers la nouvelle.
- **Images uploadées** : avec Vercel Blob, les URLs restent valides tant que le store existe ;
  sans jeton Blob, les fichiers sont écrits dans `public/uploads` (le disque du serveur doit donc être persistant).
- **Hébergement mutualisé sans Node.js** (PHP uniquement) : non compatible — il faut un hébergement Node.js ou un VPS.
- Penser à mettre à jour `NEXT_PUBLIC_SITE_URL` et les DNS du domaine.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production (avec `prisma migrate deploy`) |
| `npm run build:local` | Build sans appliquer les migrations |
| `npm run db:migrate` | Créer / appliquer une migration en développement |
| `npm run db:seed` | (dev) Contenu initial, `-- --demo` pour les données de démonstration |
| `npm run db:studio` | Explorer la base avec Prisma Studio |
| `npm run typecheck` / `npm run lint` | Vérifications |

## Structure

```
prisma/                 schéma, migrations, seed (contenu réel du cabinet)
public/images/          logo, photos de l'équipe et cas cliniques
src/proxy.ts            redirection de langue + protection /admin
src/app/admin/setup/    écran d'installation (premier lancement)
src/app/[lang]/         site public (fr / ar / en)
src/app/admin/          espace d'administration
src/app/api/            créneaux disponibles, recherche patients
src/lib/                accès aux données, auth, i18n, disponibilités, actions serveur
src/components/site/    composants du site public
src/components/admin/   composants de l'admin
```

## Sécurité

- Mots de passe hachés (bcrypt, coût 12), règle : 10 caractères min. avec majuscule, minuscule et chiffre.
- Sessions révocables (Profil → « Déconnecter les autres appareils »).
- Verrouillage 15 min après 5 tentatives échouées.
- Toutes les autorisations sont vérifiées côté serveur (DAL + Server Actions), pas seulement dans l'interface.
- Formulaires publics : validation Zod, champ piège anti-spam, limitation par IP / téléphone.
- `/admin` est exclu de l'indexation (`noindex`, `robots.txt`).
- L'écran d'installation n'existe que tant qu'aucun compte n'a été créé, et peut être protégé par `SETUP_KEY`.
````

### eslint.config.mjs
```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
```

### next.config.ts · signatures only
```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    globalNotFound: true,
    serverActions: { bodySizeLimit: "6mb" },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  async headers() { … },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

### prisma/schema.prisma
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  OWNER
  ADMIN
  DENTIST
  SECRETARY
  ASSISTANT
}

model User {
  id                 String    @id @default(cuid())
  name               String
  email              String    @unique
  phone              String?
  passwordHash       String
  role               Role      @default(SECRETARY)
  active             Boolean   @default(true)
  mustChangePassword Boolean   @default(false)
  color              String    @default("#1E9BD7")
  failedLogins       Int       @default(0)
  lockedUntil        DateTime?
  lastLoginAt        DateTime?
  createdAt          DateTime  @default(now())
  updatedAt          DateTime  @updatedAt

  sessions             Session[]
  activity             ActivityLog[]
  appointmentsAsDoctor Appointment[] @relation("AppointmentDentist")
  appointmentsCreated  Appointment[] @relation("AppointmentCreator")
  patientNotes         PatientNote[]
}

model Session {
  id        String   @id
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  expiresAt DateTime
  ip        String?
  userAgent String?
  createdAt DateTime @default(now())
  lastSeen  DateTime @default(now())

  @@index([userId])
}

model ActivityLog {
  id        String   @id @default(cuid())
  userId    String?
  user      User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  action    String
  entity    String?
  entityId  String?
  summary   String?
  ip        String?
  createdAt DateTime @default(now())

  @@index([createdAt])
  @@index([userId])
}

enum Gender {
  MALE
  FEMALE
}

model Patient {
  id          String    @id @default(cuid())
  firstName   String
  lastName    String
  phone       String
  email       String?
  birthDate   DateTime?
  gender      Gender?
  cin         String?
  address     String?
  insurance   String?
  allergies   String?
  medicalInfo String?
  locale      String    @default("fr")
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  appointments Appointment[]
  notes        PatientNote[]

  @@index([phone])
  @@index([lastName, firstName])
}

model PatientNote {
  id        String   @id @default(cuid())
  patientId String
  patient   Patient  @relation(fields: [patientId], references: [id], onDelete: Cascade)
  authorId  String?
  author    User?    @relation(fields: [authorId], references: [id], onDelete: SetNull)
  body      String
  createdAt DateTime @default(now())

  @@index([patientId])
}

enum AppointmentStatus {
  PENDING
  CONFIRMED
  COMPLETED
  CANCELLED
  NO_SHOW
}

enum AppointmentSource {
  WEBSITE
  PHONE
  WALK_IN
  STAFF
}

model Appointment {
  id            String            @id @default(cuid())
  reference     String            @unique
  patientId     String
  patient       Patient           @relation(fields: [patientId], references: [id], onDelete: Cascade)
  serviceId     String?
  service       Service?          @relation(fields: [serviceId], references: [id], onDelete: SetNull)
  dentistId     String?
  dentist       User?             @relation("AppointmentDentist", fields: [dentistId], references: [id], onDelete: SetNull)
  createdById   String?
  createdBy     User?             @relation("AppointmentCreator", fields: [createdById], references: [id], onDelete: SetNull)
  startsAt      DateTime
  endsAt        DateTime
  status        AppointmentStatus @default(PENDING)
  source        AppointmentSource @default(WEBSITE)
  patientNote   String?
  internalNote  String?
  cancelReason  String?
  createdAt     DateTime          @default(now())
  updatedAt     DateTime          @updatedAt

  @@index([startsAt])
  @@index([status])
  @@index([patientId])
}

model Service {
  id          String   @id @default(cuid())
  slug        String   @unique
  icon        String   @default("sparkles")
  image       String?
  nameFr      String
  nameAr      String
  nameEn      String
  summaryFr   String
  summaryAr   String
  summaryEn   String
  bodyFr      String   @default("")
  bodyAr      String   @default("")
  bodyEn      String   @default("")
  durationMin Int      @default(30)
  bookable    Boolean  @default(true)
  featured    Boolean  @default(false)
  published   Boolean  @default(true)
  position    Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  appointments Appointment[]
  cases        GalleryCase[]
}

model GalleryCase {
  id          String   @id @default(cuid())
  image       String
  titleFr     String
  titleAr     String
  titleEn     String
  serviceId   String?
  service     Service? @relation(fields: [serviceId], references: [id], onDelete: SetNull)
  published   Boolean  @default(true)
  position    Int      @default(0)
  createdAt   DateTime @default(now())
}

enum ReviewSource {
  GOOGLE
  WEBSITE
  INSTAGRAM
}

model Review {
  id        String       @id @default(cuid())
  author    String
  rating    Int          @default(5)
  body      String
  source    ReviewSource @default(GOOGLE)
  published Boolean      @default(true)
  position  Int          @default(0)
  createdAt DateTime     @default(now())
}

model ContactMessage {
  id        String   @id @default(cuid())
  name      String
  phone     String?
  email     String?
  subject   String?
  body      String
  locale    String   @default("fr")
  read      Boolean  @default(false)
  archived  Boolean  @default(false)
  ip        String?
  createdAt DateTime @default(now())

  @@index([read, createdAt])
}

model OpeningHour {
  dayOfWeek  Int     @id
  isOpen     Boolean @default(true)
  openTime   String  @default("09:00")
  closeTime  String  @default("18:30")
  breakStart String?
  breakEnd   String?
}

model ClosedDay {
  id        String   @id @default(cuid())
  date      DateTime @unique @db.Date
  reasonFr  String?
  createdAt DateTime @default(now())
}

model Settings {
  id               Int      @id @default(1)
  clinicName       String   @default("Cabinet Dentaire Dr. Akram Lefrarni")
  doctorName       String   @default("Dr. Akram Lefrarni")
  phone            String   @default("05 36 68 89 39")
  whatsapp         String?
  email            String?
  instagram        String?  @default("dr.akramlefrarni")
  facebook         String?
  addressFr        String   @default("")
  addressAr        String   @default("")
  addressEn        String   @default("")
  mapsUrl          String?
  latitude         Float?
  longitude        Float?
  announcementFr   String?
  announcementAr   String?
  announcementEn   String?
  slotMinutes      Int      @default(30)
  minNoticeHours   Int      @default(2)
  maxDaysAhead     Int      @default(45)
  slotCapacity     Int      @default(1)
  bookingEnabled   Boolean  @default(true)
  updatedAt        DateTime @updatedAt
}
```

### prisma/seed.ts · signatures only
```ts
import { PrismaClient, type Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { fromZonedTime, formatInTimeZone } from "date-fns-tz";
import { installDefaultContent } from "../src/lib/setup/defaults";
import { databaseUrls } from "../src/lib/db-url.mjs";

try {
  process.loadEnvFile(".env");
} catch {
}
const db = new PrismaClient({ datasourceUrl: databaseUrls().pooled });
const TZ = "Africa/Casablanca";
const DEMO = process.argv.includes("--demo");

async function upsertUser(email: string, name: string, role: Role, password: string, color: string, mustChange = false) { … }

async function main() { … }

async function seedDemo(ownerId: string | null) { … }

main()
  .catch((e) => { … })
  .finally(() => db.$disconnect());
```

### src/app/[lang]/services/page.tsx · signatures only
```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { PageHero } from "@/components/site/page-hero";
import { ServicesGrid } from "@/components/site/services-grid";
import { SectionHeading } from "@/components/ui/typography/section-heading";
import { ProcessSteps } from "@/components/site/process-steps";
import { CtaBand } from "@/components/site/cta-band";
import { NoiseOverlay } from "@/components/ui/backgrounds/noise-overlay";
import { InteractiveBackground } from "@/components/ui/interactive-background/interactive-background";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> { … }

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) { … }
```

### src/app/[lang]/services/[slug]/loading.tsx · signatures only
```tsx
export default function Loading() { … }
```

### src/app/[lang]/services/[slug]/page.tsx · signatures only
```tsx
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

export async function generateStaticParams() { … }

async function load(slug: string) { … }

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> { … }

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) { … }
```

### src/app/admin/(panel)/services/page.tsx · signatures only
```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Eye, EyeOff, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { requirePermission } from "@/lib/auth/dal";
import { toggleServicePublished } from "@/lib/actions/admin/content";
import { ServiceIcon } from "@/components/site/icons";
import { ActionButton } from "@/components/admin/action-form";
import { Badge, ButtonLink, Card, PageHeader } from "@/components/admin/ui";

export const instant = false;

export const metadata: Metadata = { title: "Soins" };

export default async function ServicesAdminPage() { … }
```

### src/app/admin/(panel)/services/[id]/page.tsx · signatures only
```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import { requirePermission } from "@/lib/auth/dal";
import { deleteService, saveService } from "@/lib/actions/admin/content";
import { SERVICE_ICONS } from "@/components/site/icons";
import { ActionButton, ActionForm, SubmitButton } from "@/components/admin/action-form";
import { Field, PageHeader, buttonClass } from "@/components/admin/ui";
import { LangTabs } from "@/components/admin/lang-tabs";

export const instant = false;

export const metadata: Metadata = { title: "Soin" };

export default async function ServiceEditPage({ params }: PageProps<"/admin/services/[id]">) { … }
```

### src/app/api/admin/patients/route.ts · signatures only
```ts
import { NextResponse, type NextRequest } from "next/server";
import { readSession } from "@/lib/auth/session";
import { can } from "@/lib/auth/permissions";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) { … }
```

### src/app/api/admin/slots/route.ts · signatures only
```ts
import { NextResponse, type NextRequest } from "next/server";
import { readSession } from "@/lib/auth/session";
import { getSlots } from "@/lib/availability";
import { isDateKey } from "@/lib/time";

export async function GET(req: NextRequest) { … }
```

### src/app/api/booking/slots/route.ts · signatures only
```ts
import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSlots } from "@/lib/availability";
import { isDateKey } from "@/lib/time";

export async function GET(req: NextRequest) { … }
```

### src/app/api/booking/window/route.ts · signatures only
```ts
import { NextResponse, type NextRequest } from "next/server";
import { bookingWindow } from "@/lib/availability";

export async function GET(req: NextRequest) { … }
```

### src/components/admin/auth-shell.tsx · signatures only
```tsx
import Image from "next/image";

export function AuthShell({
  title,
  intro,
  children,
  footer,
  quote = "“Un sourire, c'est une équipe.”",
}: {
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  quote?: string;
}) { … }
```

### src/components/site/services-grid.tsx · signatures only
```tsx
import { getServices } from "@/lib/content";
import { getDictionary, pick, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/ui/animations/reveal";
import { ServiceCard } from "@/components/ui/cards/service-card";

export async function ServicesGrid({ locale, limit }: { locale: Locale; limit?: number }) { … }
```

### src/components/site/services-marquee.tsx · signatures only
```tsx
import { getServices } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { Marquee } from "@/components/ui/animations/marquee";
import { ServiceIcon } from "./icons";

export async function ServicesMarquee({ locale }: { locale: Locale }) { … }
```

### src/components/ui/README.md
```md
# Design library — `src/components/ui`

Every visual element lives in **its own folder entry: one `.tsx` + one `.module.css`**.
To change how something looks or moves, open only its `.module.css`.

| Folder | Elements |
| --- | --- |
| `animations/` | `reveal` (scroll / load entrance), `split-text` (word-by-word titles), `marquee` (infinite loop), `pointer-effects` (global engine, see below) |
| `backgrounds/` | `aurora-background` (drifting colour blobs), `grid-background`, `noise-overlay` |
| `interactive-background/` | `interactive-background` — dot grid that lights up around the cursor (drifts by itself on phones) |
| `cursor/` | `cursor-follower` — ring that trails the mouse and changes shape on links / images / text fields (desktop only) |
| `buttons/` | `button` (CTA: colour wipe, light sweep, arrow swap, magnetic), `icon-button` (circle → square + brand fill), `menu-toggle` (burger → ✕) |
| `badges/` | `eyebrow` (pill with pulsing dot + sheen) |
| `cards/` | `spotlight-card` (base surface: cursor glow, lit border, 3D tilt), `service-card`, `highlight-card`, `step-card`, `review-card`, `pillar-card`, `check-card`, `gallery-card`, `floating-chip`, `info-row`, `mini-service-card` |
| `media/` | `parallax-image` (scroll parallax + 3D tilt + glare) |
| `navigation/` | `nav-link` (text roll + pill), `footer-link` (arrow slide), `mobile-menu` (circular reveal + cascade) |
| `typography/` | `section-heading` |

## How hover effects work

`animations/pointer-effects.tsx` is mounted once in `app/[lang]/layout.tsx`. It listens to the mouse
and writes CSS variables on elements that opt in with a data attribute, so components stay server components:

- `data-spotlight` → `--mx` / `--my` (cursor position inside the element)
- `data-tilt="8"` → `--rx` / `--ry` (3D tilt, max degrees)
- `data-magnetic="0.3"` → `--tx` / `--ty` (element leans toward the cursor)
- `data-cursor="view"` → the cursor follower becomes a big “+” disc

## Rules

- Design tokens (colours, shadows, radii, easings `--ease-out-expo`, `--ease-spring`) come from `app/globals.css` (`@theme static`).
- Module CSS is wrapped in `@layer components`, so Tailwind classes passed through `className` always win.
- Hover-only effects sit in `@media (hover: hover)`; touch screens get `:active` press feedback and
  scroll-driven animations instead. `prefers-reduced-motion` is respected everywhere.
- Animate only `transform`/`translate`/`scale`/`rotate`, `opacity`, `clip-path`, colours — never layout properties.
```

### src/components/ui/cards/mini-service-card.tsx · signatures only
```tsx
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/site/icons";
import styles from "./mini-service-card.module.css";

export function MiniServiceCard({ href, icon, title }: { href: string; icon: string; title: string }) { … }
```

### src/components/ui/cards/service-card.tsx · signatures only
```tsx
import { ArrowUpRight, Clock } from "lucide-react";
import { ServiceIcon } from "@/components/site/icons";
import { cx } from "@/lib/cx";
import { SpotlightCard } from "./spotlight-card";
import styles from "./service-card.module.css";

export function ServiceCard({
  href,
  icon,
  title,
  summary,
  duration,
  index,
  featured = false,
}: {
  href: string;
  icon: string;
  title: string;
  summary: string;
  duration: string;
  index: number;
  featured?: boolean;
}) { … }
```

### src/lib/db-url.mjs · signatures only
```js
const isPg = (v) => typeof v === "string" && /^postgres(ql)?:\/\//.test(v.trim());
const isAccelerate = (v) => typeof v === "string" && /^prisma(\+postgres)?:\/\//.test(v.trim());

function find(env, names, suffixes) { … }

export function databaseUrls(env = process.env) { … }
```

### src/lib/db.ts
```ts
import "server-only";
import { PrismaClient } from "@prisma/client";
import { databaseUrls } from "./db-url.mjs";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: databaseUrls().pooled,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
```

### src/lib/fonts.ts
```ts
import { Manrope, Instrument_Serif } from "next/font/google";

export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

export const fontVariables = `${manrope.variable} ${instrument.variable}`;
```

### src/lib/labels.ts
```ts
import type { AppointmentSource, AppointmentStatus } from "@prisma/client";

export const STATUS_LABELS: Record<AppointmentStatus, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmé",
  COMPLETED: "Terminé",
  CANCELLED: "Annulé",
  NO_SHOW: "Absent",
};

export const SOURCE_LABELS: Record<AppointmentSource, string> = {
  WEBSITE: "Site web",
  PHONE: "Téléphone",
  WALK_IN: "Sur place",
  STAFF: "Équipe",
};
```

### src/lib/messages.ts · signatures only
```ts
import { formatClinicDate, clinicTime } from "@/lib/time";

type A = { reference: string; startsAt: Date; patient: { firstName: string; locale?: string | null } };

export function confirmationText(a: A, clinic = "Dr. Akram Lefrarni") { … }

export function reminderText(a: A, clinic = "Dr. Akram Lefrarni") { … }
```

### src/lib/phone.ts · signatures only
```ts
export function formatPhone(phone: string) { … }

export function telHref(phone: string) { … }

export function whatsappNumber(phone: string) { … }

export function whatsappLink(phone: string, text?: string) { … }

export function normalizePhone(phone: string) { … }
```

### src/lib/seo.ts · signatures only
```ts
export function siteUrl() { … }
```

### src/lib/submit.ts · signatures only
```ts
import { startTransition } from "react";

export function keepValues(dispatch: (form: FormData) => void) { … }
```

### src/lib/time.ts · signatures only
```ts
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";

export const CLINIC_TZ = "Africa/Casablanca";

export function clinicDateKey(d: Date = new Date()) { … }

export function clinicTime(d: Date) { … }

export function clinicToUtc(dateKey: string, time: string) { … }

export function dayOfWeek(dateKey: string) { … }

export function addDaysKey(dateKey: string, days: number) { … }

export function isDateKey(v: unknown): v is string { … }

export function timeToMinutes(t: string) { … }

export function minutesToTime(min: number) { … }

export function clinicDayRange(dateKey: string) { … }

const intlLocale = { fr: "fr-MA", ar: "ar-MA", en: "en-GB" } as const;
export type DateLocale = keyof typeof intlLocale;

export function formatClinicDate(d: Date, locale: DateLocale = "fr", opts: Intl.DateTimeFormatOptions = {}) { … }

export function formatClinicDateTime(d: Date, locale: DateLocale = "fr") { … }

export function formatShortDate(d: Date, locale: DateLocale = "fr") { … }
```

### src/lib/upload.ts · signatures only
```ts
import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX = 5 * 1024 * 1024;

export async function saveImage(file: File, folder = "gallery") { … }
```

### src/lib/utils.ts · signatures only
```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) { … }

export { formatPhone, normalizePhone, telHref, whatsappLink, whatsappNumber } from "./phone";

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeReference(prefix = "AL") { … }

export function initials(name: string) { … }

export function slugify(input: string) { … }
```

### src/lib/actions/public.ts · signatures only
```ts
"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { clientIp } from "@/lib/auth/session";
import { getSlots } from "@/lib/availability";
import { clinicToUtc, isDateKey } from "@/lib/time";
import { makeReference, normalizePhone } from "@/lib/utils";
import { logActivity } from "@/lib/activity";

const phoneSchema = z
  .string()
  .trim()
  .min(8)
  .max(20)
  .regex(/^[+\d\s().-]+$/);

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: phoneSchema.optional().or(z.literal("")),
  email: z.email().max(150).optional().or(z.literal("")),
  subject: z.string().trim().max(150).optional(),
  body: z.string().trim().min(5).max(3000),
  locale: z.enum(["fr", "ar", "en"]).default("fr"),
});

export type ContactState = { ok?: boolean; error?: string } | null;

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> { … }

const bookingSchema = z.object({
  serviceId: z.string().max(40).nullable(),
  date: z.string().refine(isDateKey),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  firstName: z.string().trim().min(2).max(60),
  lastName: z.string().trim().min(2).max(60),
  phone: phoneSchema,
  email: z.email().max(150).optional().or(z.literal("")),
  note: z.string().trim().max(1000).optional(),
  locale: z.enum(["fr", "ar", "en"]),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingResult =
  | { ok: true; reference: string; startsAt: string; endsAt: string }
  | { ok: false; error: "invalid" | "slotTaken" | "tooMany" | "disabled" };

export async function submitBooking(input: BookingInput): Promise<BookingResult> { … }
```

### src/lib/actions/setup.ts · signatures only
```ts
"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { TAGS } from "@/lib/content";
import { hashPassword, passwordIssues } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { logActivity } from "@/lib/activity";
import { installDefaultContent } from "@/lib/setup/defaults";
import { guard, optStr, str, type ActionResult } from "./admin/helpers";

const schema = z.object({
  name: z.string().trim().min(2, "nom requis").max(80),
  email: z.email("e-mail invalide").transform((e) => e.toLowerCase()),
  phone: z.string().trim().max(20).nullable(),
  password: z.string(),
  confirm: z.string(),
});

function sameSecret(a: string, b: string) { … }

export async function completeSetup(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }
```

### src/lib/actions/admin/appointments.ts · signatures only
```ts
"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import type { AppointmentStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { assertPermission } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { clinicToUtc, isDateKey, formatClinicDateTime } from "@/lib/time";
import { makeReference, normalizePhone } from "@/lib/utils";
import { STATUS_LABELS } from "@/lib/labels";
import { guard, optStr, revalidateAdmin, str, bool, type ActionResult } from "./helpers";

export async function setAppointmentStatus(id: string, status: AppointmentStatus): Promise<ActionResult> { … }

const apptSchema = z.object({
  serviceId: z.string().nullable(),
  dentistId: z.string().nullable(),
  date: z.string().refine(isDateKey, "date invalide"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "heure invalide"),
  duration: z.coerce.number().int().min(5).max(480),
  status: z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"]),
  source: z.enum(["WEBSITE", "PHONE", "WALK_IN", "STAFF"]),
  internalNote: z.string().max(2000).nullable(),
});

function readAppt(form: FormData) { … }

async function overlapCount(startsAt: Date, endsAt: Date, excludeId?: string) { … }

export async function createAppointment(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function updateAppointment(id: string, _prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function deleteAppointment(id: string): Promise<ActionResult> { … }
```

### src/lib/actions/admin/auth.ts · signatures only
```ts
"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, destroyAllSessions, destroySession, readSession } from "@/lib/auth/session";
import { hashPassword, passwordIssues, verifyPassword } from "@/lib/auth/password";
import { getCurrentUser } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { guard, revalidateAdmin, str, type ActionResult } from "./helpers";

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

export async function login(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function logout() { … }

const pwSchema = z.object({ current: z.string().min(1), next: z.string(), confirm: z.string() });

export async function changePassword(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().max(20).optional(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export async function updateProfile(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function revokeOtherSessions(): Promise<ActionResult> { … }

export async function signOutEverywhere() { … }
```

### src/lib/actions/admin/clinic.ts · signatures only
```ts
"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { assertPermission } from "@/lib/auth/dal";
import { logActivity } from "@/lib/activity";
import { TAGS } from "@/lib/content";
import { isDateKey } from "@/lib/time";
import { bool, guard, optStr, revalidateAdmin, str, type ActionResult } from "./helpers";

const time = z.string().regex(/^\d{2}:\d{2}$/);

export async function saveOpeningHours(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function addClosedDay(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function removeClosedDay(id: string): Promise<ActionResult> { … }

const bookingSchema = z.object({
  slotMinutes: z.coerce.number().int().min(5).max(120),
  minNoticeHours: z.coerce.number().int().min(0).max(168),
  maxDaysAhead: z.coerce.number().int().min(1).max(365),
  slotCapacity: z.coerce.number().int().min(1).max(10),
  bookingEnabled: z.boolean(),
});

export async function saveBookingRules(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

const settingsSchema = z.object({
  clinicName: z.string().trim().min(2).max(120),
  doctorName: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(8).max(20),
  whatsapp: z.string().trim().max(20).nullable(),
  email: z.email().nullable(),
  instagram: z.string().trim().max(60).nullable(),
  facebook: z.url().nullable(),
  addressFr: z.string().trim().min(5).max(250),
  addressAr: z.string().trim().max(250),
  addressEn: z.string().trim().max(250),
  mapsUrl: z.url().nullable(),
  latitude: z.coerce.number().min(-90).max(90).nullable(),
  longitude: z.coerce.number().min(-180).max(180).nullable(),
  announcementFr: z.string().max(200).nullable(),
  announcementAr: z.string().max(200).nullable(),
  announcementEn: z.string().max(200).nullable(),
});

export async function saveSettings(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }
```

### src/lib/actions/admin/helpers.ts · signatures only
```ts
import "server-only";
import { refresh, revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { ForbiddenError } from "@/lib/auth/dal";

export type ActionResult = { ok: boolean; message?: string; error?: string; data?: Record<string, unknown> } | null;

export function revalidateAdmin(...tags: string[]) { … }

export function zodMessage(err: z.ZodError) { … }

export async function guard(fn: () => Promise<ActionResult>): Promise<ActionResult> { … }

export const str = (v: FormDataEntryValue | null) => ( … );
export const optStr = (v: FormDataEntryValue | null) => { … };
export const bool = (v: FormDataEntryValue | null) => v === "on" || v === "true" || v === "1";
```

### src/lib/actions/admin/messages.ts · signatures only
```ts
"use server";

import { db } from "@/lib/db";
import { assertPermission } from "@/lib/auth/dal";
import { guard, revalidateAdmin, type ActionResult } from "./helpers";

export async function setMessageRead(id: string, read: boolean): Promise<ActionResult> { … }

export async function archiveMessage(id: string, archived: boolean): Promise<ActionResult> { … }

export async function deleteMessage(id: string): Promise<ActionResult> { … }
```

### src/lib/actions/admin/patients.ts · signatures only
```ts
"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { assertPermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { logActivity } from "@/lib/activity";
import { normalizePhone } from "@/lib/utils";
import { guard, optStr, revalidateAdmin, str, type ActionResult } from "./helpers";

const schema = z.object({
  firstName: z.string().trim().min(2, "prénom requis").max(60),
  lastName: z.string().trim().min(2, "nom requis").max(60),
  phone: z.string().trim().min(8, "téléphone requis").max(20),
  email: z.email().nullable(),
  birthDate: z.string().nullable(),
  gender: z.enum(["MALE", "FEMALE"]).nullable(),
  cin: z.string().max(20).nullable(),
  address: z.string().max(200).nullable(),
  insurance: z.string().max(60).nullable(),
  locale: z.enum(["fr", "ar", "en"]),
});

function read(form: FormData) { … }

export async function createPatient(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function updatePatient(id: string, _prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function deletePatient(id: string): Promise<ActionResult> { … }

export async function addPatientNote(patientId: string, _prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function deletePatientNote(id: string): Promise<ActionResult> { … }
```

### src/lib/actions/admin/users.ts · signatures only
```ts
"use server";

import { z } from "zod";
import type { Role } from "@prisma/client";
import { db } from "@/lib/db";
import { assertPermission } from "@/lib/auth/dal";
import { assignableRoles, canManageUser, ROLE_LABELS } from "@/lib/auth/permissions";
import { generatePassword, hashPassword, passwordIssues } from "@/lib/auth/password";
import { destroyAllSessions } from "@/lib/auth/session";
import { logActivity } from "@/lib/activity";
import { bool, guard, optStr, revalidateAdmin, str, type ActionResult } from "./helpers";

const ROLES = ["OWNER", "ADMIN", "DENTIST", "SECRETARY", "ASSISTANT"] as const;

const createSchema = z.object({
  name: z.string().trim().min(2, "nom requis").max(80),
  email: z.email("e-mail invalide").transform((e) => e.toLowerCase()),
  phone: z.string().trim().max(20).nullable(),
  role: z.enum(ROLES),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export async function createUser(_prev: ActionResult, form: FormData): Promise<ActionResult> { … }

async function loadTarget(actorRole: Role, id: string) { … }

export async function updateUser(id: string, _prev: ActionResult, form: FormData): Promise<ActionResult> { … }

export async function resetUserPassword(id: string): Promise<ActionResult> { … }

export async function deleteUser(id: string): Promise<ActionResult> { … }
```

### src/lib/auth/dal.ts · signatures only
```ts
import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { readSession } from "./session";
import { can, type Permission } from "./permissions";

export type CurrentUser = NonNullable<Awaited<ReturnType<typeof readSession>>>["user"];

export const getCurrentUser = cache(async () => { … });

export async function requireUser(): Promise<CurrentUser> { … }

export async function requirePermission(permission: Permission): Promise<CurrentUser> { … }

export class ForbiddenError extends Error {}

export async function assertPermission(permission: Permission): Promise<CurrentUser> { … }
```

### src/lib/auth/password.ts · signatures only
```ts
import "server-only";
import bcrypt from "bcryptjs";

export function hashPassword(password: string) { … }

export function verifyPassword(password: string, hash: string) { … }

export function passwordIssues(pw: string): string | null { … }

export function generatePassword(length = 14) { … }
```

### src/lib/auth/permissions.ts
```ts
import type { Role } from "@prisma/client";

export const PERMISSIONS = [
  "dashboard.view",
  "stats.view",
  "appointments.view",
  "appointments.manage",
  "patients.view",
  "patients.manage",
  "patients.medical",
  "patients.delete",
  "messages.manage",
  "content.manage",
  "schedule.manage",
  "settings.manage",
  "users.manage",
  "activity.view",
] as const;
export type Permission = (typeof PERMISSIONS)[number];

const ALL = [...PERMISSIONS];

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  OWNER: ALL,
  ADMIN: ALL.filter((p) => p !== "users.manage"),
  DENTIST: [
    "dashboard.view",
    "stats.view",
    "appointments.view",
    "appointments.manage",
    "patients.view",
    "patients.manage",
    "patients.medical",
    "messages.manage",
    "schedule.manage",
  ],
  SECRETARY: [
    "dashboard.view",
    "appointments.view",
    "appointments.manage",
    "patients.view",
    "patients.manage",
    "messages.manage",
  ],
  ASSISTANT: ["dashboard.view", "appointments.view", "patients.view"],
};

export function can(role: Role, permission: Permission) {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function canManageUser(actor: Role) {
  return actor === "OWNER";
}

export function assignableRoles(actor: Role): Role[] {
  return actor === "OWNER" ? ["OWNER", "ADMIN", "DENTIST", "SECRETARY", "ASSISTANT"] : [];
}

export const ROLE_LABELS: Record<Role, string> = {
  OWNER: "Propriétaire",
  ADMIN: "Administrateur",
  DENTIST: "Praticien",
  SECRETARY: "***",
  ASSISTANT: "Assistant(e)",
};

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  OWNER: "Accès total, gestion de tous les comptes et paramètres.",
  ADMIN: "Gère le cabinet, l'agenda, le contenu et les paramètres (les comptes restent réservés au propriétaire).",
  DENTIST: "Agenda, dossiers patients complets et informations médicales.",
  SECRETARY: "Agenda, rendez-vous, fiches patients et messages.",
  ASSISTANT: "Consultation du planning et des fiches patients.",
};
```

### src/lib/auth/session.ts · signatures only
```ts
import "server-only";
import { cookies, headers } from "next/headers";
import { db } from "@/lib/db";

export const SESSION_COOKIE = "cab_session";
const SESSION_DAYS = 7;

function toHex(buf: ArrayBuffer) { … }

async function hashToken(token: string) { … }

export async function clientIp() { … }

export async function createSession(userId: string) { … }

export async function readSession() { … }

export async function destroySession() { … }

export async function destroyAllSessions(userId: string) { … }
```

### src/lib/setup/status.ts · signatures only
```ts
import "server-only";
import { db } from "@/lib/db";
import { databaseUrls } from "@/lib/db-url.mjs";

export type DbHealth =
  | { ok: true; empty: boolean }
  | { ok: false; reason: "missing" | "tables" | "unreachable"; detail?: string };

export async function dbHealth(): Promise<DbHealth> { … }

export const setupKeyRequired = () => Boolean(process.env.SETUP_KEY);
```
## Not included
- omitted (budget): 145 files — see `[omitted]` in Structure
