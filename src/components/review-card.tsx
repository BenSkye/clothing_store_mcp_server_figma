import { RatingStars } from './rating-stars';

type ReviewCardProps = {
  name: string;
  rating: number;
  text: string;
  date: string;
};

export function ReviewCard({ name, rating, text, date }: ReviewCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-white p-6">
      <RatingStars rating={rating} />
      <div className="mt-3 flex items-center gap-2">
        <h4 className="text-xl font-bold">{name}</h4>
        <span className="text-green-600">●</span>
      </div>
      <p className="mt-2 text-sm leading-6 text-black/60">“{text}”</p>
      <p className="mt-4 text-sm text-black/60">{date}</p>
    </article>
  );
}
