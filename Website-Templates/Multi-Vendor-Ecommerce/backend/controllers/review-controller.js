import { newId, withDemoReviewSummary } from "../models/store.js";
import { HttpError, requiredText } from "../utils/http.js";

function findPublicProduct(state, productId) {
  const product = state.products.find((item) => item.id === productId && item.status === "active");
  if (!product) return null;
  if (product.vendorId.startsWith("demo-")) return product;
  const vendor = state.users.find((user) => user.id === product.vendorId);
  return vendor?.role === "vendor" && vendor.vendorStatus === "approved" && vendor.accountStatus !== "suspended"
    ? product
    : null;
}

function productReviews(state, product) {
  return (Array.isArray(state.reviews) ? state.reviews : [])
    .filter((review) => review.productId === product.id)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export function withCustomerReviewSummary(product, reviews) {
  const base = withDemoReviewSummary(product);
  const baseCount = Number.isInteger(base.reviewCount) && base.reviewCount > 0 && Number.isFinite(base.rating) ? base.reviewCount : 0;
  const reviewCount = baseCount + reviews.length;
  if (!reviewCount) {
    const unratedProduct = { ...product };
    delete unratedProduct.rating;
    delete unratedProduct.reviewCount;
    return unratedProduct;
  }
  const ratingTotal = (baseCount ? base.rating * baseCount : 0)
    + reviews.reduce((sum, review) => sum + review.rating, 0);
  return {
    ...product,
    rating: Math.round(ratingTotal / reviewCount * 100) / 100,
    reviewCount,
  };
}

function reviewEligibility(state, product, userId) {
  const reviews = Array.isArray(state.reviews) ? state.reviews : [];
  const alreadyReviewed = reviews.some((review) => review.productId === product.id && review.userId === userId);
  const orders = state.orders.filter((order) => order.userId === userId
    && order.items.some((item) => item.productId === product.id));
  const hasPurchased = orders.some((order) => order.paymentStatus === "Paid");
  const hasDeliveredOrder = orders.some((order) => order.paymentStatus === "Paid" && order.status === "Delivered");
  return { canReview: hasDeliveredOrder && !alreadyReviewed, hasPurchased, hasDeliveredOrder, alreadyReviewed };
}

export function createReviewController(store) {
  return {
    list: async (req, res) => {
      const state = await store.read();
      const product = findPublicProduct(state, req.params.productId);
      if (!product) throw new HttpError(404, "Product not found.");
      const reviews = productReviews(state, product);
      const summary = withCustomerReviewSummary(product, reviews);
      res.json({
        rating: summary.rating,
        reviewCount: summary.reviewCount || 0,
        reviews: reviews.map(({ id, reviewerName, rating, comment, createdAt }) => ({
          id,
          reviewerName,
          rating,
          comment,
          createdAt,
          verifiedPurchase: true,
        })),
      });
    },

    eligibility: async (req, res) => {
      const state = await store.read();
      const product = findPublicProduct(state, req.params.productId);
      if (!product) throw new HttpError(404, "Product not found.");
      res.json(reviewEligibility(state, product, req.user.id));
    },

    create: async (req, res) => {
      const rating = Number(req.body.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        throw new HttpError(400, "Rating must be a whole number from 1 to 5.");
      }
      const comment = requiredText(req.body.comment, "Review", 1000, 3);
      const review = await store.update((state) => {
        state.reviews ||= [];
        const product = findPublicProduct(state, req.params.productId);
        if (!product) throw new HttpError(404, "Product not found.");
        const eligibility = reviewEligibility(state, product, req.user.id);
        if (eligibility.alreadyReviewed) throw new HttpError(409, "You have already reviewed this product.");
        if (!eligibility.hasPurchased) throw new HttpError(403, "Only customers who purchased this product can review it.");
        if (!eligibility.hasDeliveredOrder) throw new HttpError(403, "You can review this product after your paid order is delivered.");
        const user = state.users.find((item) => item.id === req.user.id);
        const created = {
          id: newId("review"),
          productId: product.id,
          userId: req.user.id,
          reviewerName: user.name,
          rating,
          comment,
          createdAt: new Date().toISOString(),
        };
        state.reviews.push(created);
        return created;
      });
      res.status(201).json({ review });
    },
  };
}
