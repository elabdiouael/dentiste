import { getReviews } from "@/lib/content";
import { getDictionary, type Locale } from "@/lib/i18n";
import { Marquee } from "@/components/ui/animations/marquee";
import { Reveal } from "@/components/ui/animations/reveal";
import { ReviewCard } from "@/components/ui/cards/review-card";

export async function ReviewsMarquee({ locale }: { locale: Locale }) {
  const reviews = await getReviews();
  const t = getDictionary(locale);
  if (!reviews.length) return null;
  const half = Math.ceil(reviews.length / 2);
  const rows = [reviews.slice(0, half), reviews.slice(half).length ? reviews.slice(half) : reviews];
  return (
    <div className="space-y-4">
      {rows.map((row, idx) => (
        // Repeat short rows so one copy is always wider than the screen.
        <Marquee key={idx} reverse={idx === 1} duration={60} gap="1rem" trackClassName="py-3">
          {[...row, ...row].map((r, i) => (
            <ReviewCard key={`${r.id}-${i}`} author={r.author} body={r.body} rating={r.rating} google={r.source === "GOOGLE"} sourceLabel={t.reviews.source[r.source]} />
          ))}
        </Marquee>
      ))}
    </div>
  );
}

export async function ReviewsGrid({ locale }: { locale: Locale }) {
  const reviews = await getReviews();
  const t = getDictionary(locale);
  return (
    <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
      {reviews.map((r, i) => (
        <Reveal key={r.id} delay={(i % 3) * 0.08} effect="scale" className="mb-4 break-inside-avoid">
          <ReviewCard author={r.author} body={r.body} rating={r.rating} google={r.source === "GOOGLE"} sourceLabel={t.reviews.source[r.source]} fluid />
        </Reveal>
      ))}
    </div>
  );
}
