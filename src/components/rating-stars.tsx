type RatingStarsProps = {
  rating: number;
  size?: 'sm' | 'md';
};

export function RatingStars({ rating, size = 'sm' }: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const showHalf = rating % 1 !== 0;
  const className = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="text-[#f6b400]">
        {Array.from({ length: fullStars }).map((_, i) => (
          <span key={i}>★</span>
        ))}
        {showHalf ? <span>☆</span> : null}
      </div>
      <span className="text-black">
        {rating.toFixed(1)}
        <span className="text-black/60">/5</span>
      </span>
    </div>
  );
}
