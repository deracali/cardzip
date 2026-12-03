"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getMarketplaceSession, marketplaceApi, type MarketPaymentProvider, type MarketProduct, type MarketProductReviews, type MarketReviewEligibility } from "../lib/marketplaceApi";
import ProductRating from "./ProductRating";

export default function ProductDetails({ slug }: { slug: string }) {
  const router = useRouter();
  const [product, setProduct] = useState<MarketProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [providers, setProviders] = useState<MarketPaymentProvider[]>([]);
  const [currency, setCurrency] = useState("USD");
  const [selectedProvider, setSelectedProvider] = useState<MarketPaymentProvider["id"]>("paystack");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [reviews, setReviews] = useState<MarketProductReviews>({ reviewCount: 0, reviews: [] });
  const [reviewEligibility, setReviewEligibility] = useState<MarketReviewEligibility | null>(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  useEffect(() => {
    let active = true;
    marketplaceApi.products()
      .then((result) => {
        const found = result.products.find((item) => item.slug === slug);
        if (!active) return;
        if (!found) {
          setError("This product is no longer available.");
          return;
        }
        setProduct(found);
        marketplaceApi.productReviews(found.id)
          .then((reviewResult) => {
            if (active) {
              setReviews(reviewResult);
              setProduct((current) => current ? { ...current, rating: reviewResult.rating, reviewCount: reviewResult.reviewCount || undefined } : current);
            }
          })
          .catch((requestError: Error) => { if (active) setReviewError(requestError.message); });
        const session = getMarketplaceSession();
        if (session?.user.role === "client") {
          marketplaceApi.productReviewEligibility(found.id)
            .then((eligibility) => { if (active) setReviewEligibility(eligibility); })
            .catch((requestError: Error) => { if (active) setReviewError(requestError.message); });
        }
      })
      .catch((requestError: Error) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!product || !reviewEligibility?.canReview) return;
    setReviewSubmitting(true);
    setReviewError("");
    setReviewSuccess("");
    try {
      await marketplaceApi.createProductReview(product.id, { rating: reviewRating, comment: reviewComment });
      const updatedReviews = await marketplaceApi.productReviews(product.id);
      setReviews(updatedReviews);
      setProduct((current) => current ? { ...current, rating: updatedReviews.rating, reviewCount: updatedReviews.reviewCount || undefined } : current);
      setReviewEligibility((current) => current ? { ...current, canReview: false, alreadyReviewed: true } : current);
      setReviewComment("");
      setReviewRating(0);
      setReviewSuccess("Thanks for sharing your verified review.");
    } catch (requestError) {
      setReviewError(requestError instanceof Error ? requestError.message : "Could not submit your review.");
    } finally {
      setReviewSubmitting(false);
    }
  };

  useEffect(() => {
    let active = true;
    marketplaceApi.paymentProviders()
      .then((result) => {
        if (!active) return;
        const enabledProviders = result.providers.filter((provider) => provider.enabled);
        setProviders(enabledProviders);
        setCurrency(result.currency);
        if (enabledProviders.length) setSelectedProvider(enabledProviders[0].id);
      })
      .catch((requestError: Error) => { if (active) setError(requestError.message); });
    return () => { active = false; };
  }, []);

  const beginCheckout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!product || !providers.some((provider) => provider.id === selectedProvider)) return;
    const session = getMarketplaceSession();
    if (!session?.token) {
      router.push(`/login?redirect=${encodeURIComponent(`/products/${slug}`)}`);
      return;
    }
    if (session.user.role !== "client") {
      setError("Only customer accounts can place marketplace orders.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const quantity = Number(form.get("quantity"));
    setCheckoutLoading(true);
    setError("");
    try {
      const result = await marketplaceApi.createCheckout({
        provider: selectedProvider,
        items: [{ productId: product.id, quantity }],
        shippingMethod: "standard",
        shippingAddress: {
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          address: String(form.get("address") || ""),
          city: String(form.get("city") || ""),
          state: String(form.get("state") || ""),
          postalCode: String(form.get("postalCode") || ""),
          country: String(form.get("country") || ""),
        },
      });
      window.location.assign(result.checkoutUrl);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not start secure checkout.");
      setCheckoutLoading(false);
    }
  };

  if (loading) return <main className="market-main"><p className="market-state">Loading product…</p></main>;
  if (!product) return <main className="market-main"><p className="market-error" role="alert">{error}</p><Link href="/products">Browse all products</Link></main>;

  return <main className="market-product-detail">
    <Link href="/products" className="market-back-link">← Back to products</Link>
    <section className="market-product-detail-card">
      <div className="market-product-detail-image">{product.image ? <img src={product.image} alt={product.name} /> : <span>MarketHub</span>}</div>
      <div className="market-product-detail-copy"><span className="market-eyebrow">{product.category} · {product.seller}</span><h1>{product.name}</h1><ProductRating rating={product.rating} reviewCount={product.reviewCount} /><strong>${product.price.toFixed(2)}</strong><p>{product.description || "A thoughtful find from an independent MarketHub seller."}</p><p>{product.stock} currently available</p>
        <form className="market-form" onSubmit={beginCheckout}>
          <h2>Secure checkout</h2>
          <label>Quantity<input name="quantity" type="number" min="1" max={Math.min(product.stock, 20)} defaultValue="1" required /></label>
          <label>Full name<input name="name" autoComplete="name" required minLength={2} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Street address<input name="address" autoComplete="street-address" required minLength={4} /></label>
          <div className="market-form-pair"><label>City<input name="city" autoComplete="address-level2" required /></label><label>State / region<input name="state" autoComplete="address-level1" required /></label></div>
          <div className="market-form-pair"><label>ZIP / postal code<input name="postalCode" autoComplete="postal-code" required /></label><label>Country<input name="country" autoComplete="country-name" required /></label></div>
          {providers.length > 0 && <fieldset className="market-payment-options">
            <legend>Payment provider · {currency}</legend>
            {providers.map((provider) => <label key={provider.id} className="market-payment-option">
              <input
                type="radio"
                name="paymentProvider"
                value={provider.id}
                checked={selectedProvider === provider.id}
                onChange={() => setSelectedProvider(provider.id)}
              />
              <span>{provider.name}</span>
            </label>)}
          </fieldset>}
          {error && <p className="market-error" role="alert">{error}</p>}
          {providers.length > 0
            ? <button className="market-button market-button-primary" disabled={checkoutLoading || !product.stock}>
              {checkoutLoading ? "Connecting to provider…" : "Continue to payment"}
            </button>
            : <p className="market-payment-unavailable">Secure checkout is not configured for {currency}. Please contact the store administrator.</p>}
          <small>Prices are calculated by the server. Card and bank details are entered only on the provider’s secure checkout.</small>
        </form>
      </div>
    </section>
    <section className="market-product-reviews" aria-labelledby="market-reviews-title">
      <div className="market-product-reviews-heading">
        <div><span className="market-eyebrow">CUSTOMER FEEDBACK</span><h2 id="market-reviews-title">Reviews</h2></div>
        <ProductRating rating={reviews.rating ?? product.rating} reviewCount={reviews.reviewCount || product.reviewCount} />
      </div>
      {reviewError && <p className="market-error" role="alert">{reviewError}</p>}
      {reviewSuccess && <p className="market-review-success" role="status">{reviewSuccess}</p>}
      {reviews.reviews.length ? <div className="market-review-list">{reviews.reviews.map((review) => <article className="market-review-item" key={review.id}>
        <div className="market-review-item-heading"><div><strong>{review.reviewerName}</strong>{review.verifiedPurchase && <span>Verified purchase</span>}</div><ProductRating rating={review.rating} showReviewCount={false} /></div>
        <p>{review.comment}</p>
        <time dateTime={review.createdAt}>{new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(review.createdAt))}</time>
      </article>)}</div> : <p className="market-state">No written reviews yet. Verified customer reviews will appear here.</p>}
      {reviewEligibility?.canReview && <form className="market-review-form" onSubmit={submitReview}>
        <h3>Leave a review</h3>
        <fieldset>
          <legend>Your rating</legend>
          <div className="market-review-stars">{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" aria-label={`${value} star${value === 1 ? "" : "s"}`} aria-pressed={reviewRating >= value} onClick={() => setReviewRating(value)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.45 1.08 6.28L12 17.15l-5.63 2.98 1.08-6.28L2.9 9.4l6.3-.9L12 2.8Z" /></svg>
          </button>)}</div>
        </fieldset>
        <label>Your review<textarea value={reviewComment} onChange={(event) => setReviewComment(event.target.value)} minLength={3} maxLength={1000} rows={4} required placeholder="What should other shoppers know about this product?" /></label>
        <button className="market-button market-button-primary" type="submit" disabled={reviewSubmitting || !reviewRating}>{reviewSubmitting ? "Submitting…" : "Submit review"}</button>
      </form>}
      {!reviewEligibility && !getMarketplaceSession() && <p className="market-review-eligibility"><Link href={`/login?redirect=${encodeURIComponent(`/products/${slug}`)}`}>Sign in</Link> to leave a review after your order is delivered.</p>}
      {reviewEligibility && !reviewEligibility.canReview && <p className="market-review-eligibility">{reviewEligibility.alreadyReviewed ? "You’ve already reviewed this product." : reviewEligibility.hasPurchased ? "You can leave a review once your paid order is delivered." : "Reviews are available to customers who have purchased this product."}</p>}
    </section>
  </main>;
}
