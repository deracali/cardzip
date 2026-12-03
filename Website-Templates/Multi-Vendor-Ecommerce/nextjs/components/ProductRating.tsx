import { Star } from "lucide-react";

export default function ProductRating({ rating, reviewCount, showReviewCount = true }: { rating?: number; reviewCount?: number; showReviewCount?: boolean }) {
  if (!rating || !Number.isFinite(rating) || rating > 5 || (showReviewCount && (!reviewCount || reviewCount < 1))) return null;

  return <span className="market-product-rating" aria-label={`${rating.toFixed(1)} out of 5 stars${showReviewCount ? ` from ${reviewCount?.toLocaleString()} reviews` : ""}`}>
    <Star className="market-product-rating-star" size={14} fill="currentColor" aria-hidden="true" />
    <strong>{rating.toFixed(1)}</strong>
    {showReviewCount && <span>{reviewCount?.toLocaleString()} reviews</span>}
  </span>;
}
