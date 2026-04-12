import type { CriticReview } from "../types/movie";
import { formatReviewDate, formatScore } from "../utils/formatters";

type ReviewCardProps = {
  review: CriticReview;
};

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="surface-card rounded-[1.75rem] p-5 sm:p-6">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs tracking-[0.22em] text-amber-100 uppercase">
            Critic review
          </p>
          <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">
            {review.criticName}
          </h2>
          {review.headline ? (
            <p className="mt-1 text-sm text-slate-300">{review.headline}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
          {review.score !== null ? (
            <span className="rounded-full border border-amber-200/25 bg-amber-300/10 px-3 py-1 font-semibold text-amber-100">
              {formatScore(review.score)}
            </span>
          ) : null}
          {review.publishedAt ? (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {formatReviewDate(review.publishedAt)}
            </span>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
        {review.content}
      </p>
    </article>
  );
}
