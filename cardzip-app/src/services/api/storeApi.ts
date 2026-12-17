import { CommunityListing, CommunityListingReview, CommunityListingReviewSummary, CreateStoreOrderPayload, StoreOrder, StoreProduct } from '../../types/store';
import { Platform } from 'react-native';
import { PaginatedList, PaginationInfo } from '../../types/pagination';
import { API_BASE_URL } from './config';
import { connectionReason } from './httpError';
import type { StorefrontPreferences } from '../../services/storePreferences';
import type {
  CreateShopAppointmentPayload,
  CreateShopProductPayload,
  OwnerShopResponse,
  ShopAppointment,
  ShopAppointmentStatus,
  ShopApplicationPayload,
  ShopProduct,
  ShopProfile,
} from '../../types/shop';

const defaultPagination = (page: number, limit: number, totalItems: number): PaginationInfo => ({
  page,
  limit,
  totalItems,
  totalPages: Math.ceil(totalItems / limit),
  hasNextPage: false,
  hasPreviousPage: page > 1,
});

const requestList = async <T>(path: string, page: number, limit: number, init?: RequestInit): Promise<PaginatedList<T>> => {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    });
  } catch (error) {
    throw new Error(`Could not reach Cardzip: ${connectionReason(error)}`);
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const message = body && typeof body === 'object' && 'message' in body
      ? String(body.message)
      : response.statusText
        ? `${response.statusText} (${response.status})`
        : `The server returned ${response.status}.`;
    throw new Error(message);
  }

  const items = body && typeof body === 'object' && 'data' in body ? body.data : body;
  const rows = Array.isArray(items) ? items as T[] : [];
  const pagination = body?.pagination as PaginationInfo | undefined;
  return { items: rows, pagination: pagination ?? defaultPagination(page, limit, rows.length) };
};

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const isFormData = typeof FormData !== 'undefined' && init?.body instanceof FormData;
  const headers = {
    ...(!isFormData ? { 'Content-Type': 'application/json' } : {}),
    ...(init?.headers ?? {}),
  };
  let response: Response;
  try {
    response = isFormData
      ? await new Promise<Response>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(init?.method ?? 'POST', `${API_BASE_URL}${path}`);
      Object.entries(headers).forEach(([name, value]) => xhr.setRequestHeader(name, String(value)));
      xhr.onload = () => resolve(new Response(xhr.responseText, { status: xhr.status, statusText: xhr.statusText }));
      xhr.onerror = () => reject(new Error('Network error while uploading files.'));
      xhr.ontimeout = () => reject(new Error('File upload timed out.'));
      xhr.timeout = 60000;
      xhr.send(init?.body as XMLHttpRequestBodyInit);
      })
      : await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  } catch (error) {
    throw new Error(`Could not reach Cardzip: ${connectionReason(error)}`);
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const message = body && typeof body === 'object' && 'message' in body
      ? String(body.message)
      : response.statusText
        ? `${response.statusText} (${response.status})`
        : `The server returned ${response.status}.`;
    throw new Error(message);
  }

  const payload = (body && typeof body === 'object' && 'data' in body ? body.data : body) as T;
  return payload;
};

export const fetchStoreProductsApi = async (
  page = 1,
  limit = 20,
  category = '',
  preferences?: StorefrontPreferences,
  search = '',
): Promise<PaginatedList<StoreProduct>> => {
  const query = new URLSearchParams({ page: String(page), limit: String(limit), sort: 'featured' });
  if (category.trim()) query.set('category', category.trim());
  if (search.trim()) query.set('search', search.trim().slice(0, 100));
  if (preferences) query.set('preferences', JSON.stringify(preferences));
  return requestList<StoreProduct>(`/api/store/products?${query.toString()}`, page, limit);
};

export const fetchDigitalProductsApi = async (
  productType: 'website' | 'app' | 'ios_app' | 'full_stack' | 'admin' | 'all' = 'all',
  search = '',
  preferences?: StorefrontPreferences,
  page = 1,
  limit = 12,
): Promise<PaginatedList<StoreProduct>> => {
  const types = productType === 'all' ? ['website', 'app', 'ios_app', 'full_stack', 'admin'] : [productType];
  const results = await Promise.all(types.map((type) => {
    const query = new URLSearchParams({ productType: type, page: String(page), limit: String(limit), sort: 'featured' });
    if (search.trim()) query.set('search', search.trim().slice(0, 100));
    if (preferences) query.set('preferences', JSON.stringify(preferences));
    return requestList<StoreProduct>(`/api/store/products?${query.toString()}`, page, limit);
  }));
  return {
    items: results.flatMap((result) => result.items).sort(
      (left, right) => Number(Boolean(right.isPromoted)) - Number(Boolean(left.isPromoted))
        || new Date(right.createdAt || 0).getTime() - new Date(left.createdAt || 0).getTime(),
    ),
    pagination: {
      page,
      limit: limit * types.length,
      totalItems: results.reduce((total, result) => total + result.pagination.totalItems, 0),
      totalPages: Math.max(...results.map((result) => result.pagination.totalPages)),
      hasNextPage: results.some((result) => result.pagination.hasNextPage),
      hasPreviousPage: page > 1,
    },
  };
};

export const fetchStoreProductBySlugApi = async (slug: string): Promise<StoreProduct> => {
  return request<StoreProduct>(`/api/store/products/${encodeURIComponent(slug)}`);
};

export interface CreateSellerDigitalAssetPayload {
  name: string;
  productType: 'website' | 'app' | 'ios_app' | 'full_stack' | 'admin';
  category: string;
  description: string;
  price: number;
  usePrice: number;
  templatePrice: number;
  sellerContact: string;
  sourceCodeUrl?: string;
  sourceCodeCloudinaryUrl?: string;
  templateSourceCodeUrl?: string;
  templateSourceCodeCloudinaryUrl?: string;
  templateSourceCodeParts: { name: string; url: string; cloudinaryUrl?: string; mimeType: string }[];
  documents: { name: string; url: string; cloudinaryUrl?: string; mimeType: string }[];
  websiteUrl?: string;
  apkUrl?: string;
  iosAppUrl?: string;
  previewVideoUrl?: string;
  screenshots: string[];
}

export interface SellerDigitalAssetSubmission {
  _id: string;
  name: string;
  productType: 'website' | 'app' | 'ios_app' | 'full_stack' | 'admin';
  price: number;
  usePrice?: number;
  templatePrice?: number;
  sellerListingStatus: 'pending_review' | 'approved' | 'rejected';
  sellerReviewNote?: string;
  createdAt?: string;
}

export const uploadSellerDigitalAssetImageApi = async (
  token: string,
  photo: { uri: string; fileName?: string | null; mimeType?: string | null },
): Promise<string> => {
  const body = new FormData();
  const type = photo.mimeType || 'image/jpeg';
  body.append('image', {
    uri: photo.uri,
    name: photo.fileName || `digital-asset.${type.split('/')[1] || 'jpg'}`,
    type,
  } as never);
  const result = await request<{ url: string }>('/api/store/digital-assets/images', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
  return result.url;
};

export const uploadSellerDigitalAssetPreviewVideoApi = async (
  token: string,
  video: { uri: string; name: string; mimeType?: string | null },
): Promise<string> => {
  const body = new FormData();
  body.append('video', {
    uri: video.uri,
    name: video.name,
    type: video.mimeType || 'video/mp4',
  } as never);
  const result = await request<{ url: string }>('/api/store/digital-assets/videos', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
  return result.url;
};

export const uploadSellerDigitalAssetSourceCodeApi = async (
  token: string,
  file: { uri: string; name: string; mimeType?: string | null },
): Promise<{ sourceCodeUrl: string; sourceCodeCloudinaryUrl?: string }> => {
  const body = new FormData();
  body.append('sourceCode', {
    uri: file.uri,
    name: file.name,
    type: file.mimeType || 'application/zip',
  } as never);
  const result = await request<{ sourceCodeUrl: string; sourceCodeCloudinaryUrl?: string }>('/api/store/digital-assets/source-code', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
  return result;
};

export const uploadSellerDigitalAssetDocumentApi = async (
  token: string,
  file: { uri: string; name: string; mimeType?: string | null },
): Promise<{ name: string; url: string; cloudinaryUrl?: string; mimeType: string }> => {
  const body = new FormData();
  body.append('document', {
    uri: file.uri,
    name: file.name,
    type: file.mimeType || 'application/octet-stream',
  } as never);
  const result = await request<{ document: { name: string; url: string; cloudinaryUrl?: string; mimeType: string } }>('/api/store/digital-assets/documents', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
  return result.document;
};

export const createSellerDigitalAssetApi = async (
  token: string,
  payload: CreateSellerDigitalAssetPayload,
): Promise<SellerDigitalAssetSubmission> => request<SellerDigitalAssetSubmission>('/api/store/digital-assets', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify(payload),
});

export const fetchMyDigitalAssetsApi = async (token: string): Promise<SellerDigitalAssetSubmission[]> => request<SellerDigitalAssetSubmission[]>('/api/store/digital-assets/mine', {
  headers: { Authorization: `Bearer ${token}` },
});

export const fetchCommunityListingsApi = async (
  page = 1,
  limit = 40,
  preferences?: StorefrontPreferences,
): Promise<PaginatedList<CommunityListing>> => {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (preferences) query.set('preferences', JSON.stringify(preferences));
  return requestList<CommunityListing>(`/api/community-market/listings?${query.toString()}`, page, limit);
};

export interface CommunityPromotionPerformance {
  _id: string;
  targetName: string;
  status: string;
  displayStatus?: string;
  startsAt?: string;
  endsAt?: string;
  impressions: number;
  clicks: number;
  clickThroughRate: number;
}

export const fetchMyCommunityPromotionsApi = async (token: string): Promise<CommunityPromotionPerformance[]> => request<CommunityPromotionPerformance[]>('/api/community-market/promotions/mine', {
  headers: { Authorization: `Bearer ${token}` },
});

export const fetchMyCommunityListingsApi = async (token: string, page = 1, limit = 50): Promise<PaginatedList<CommunityListing>> => {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  return requestList<CommunityListing>(`/api/community-market/listings/mine?${query.toString()}`, page, limit, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export interface CommunityConversation {
  _id: string;
  listing: CommunityListing | null;
  buyer: { _id: string; name: string; profileImage?: string } | null;
  seller: { _id: string; name: string; profileImage?: string } | null;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount?: number;
}

export interface CommunityMessage {
  _id: string;
  conversation: string;
  sender: { _id: string; name: string; profileImage?: string } | null;
  body: string;
  createdAt: string;
}

export const fetchCommunityConversationsApi = async (token: string): Promise<CommunityConversation[]> => request<CommunityConversation[]>('/api/community-market/conversations', {
  headers: { Authorization: `Bearer ${token}` },
});

export const markCommunityConversationReadApi = async (token: string, conversationId: string): Promise<void> => request<void>(`/api/community-market/conversations/${encodeURIComponent(conversationId)}/read`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
});

export const startCommunityConversationApi = async (token: string, listingId: string): Promise<CommunityConversation> => request<CommunityConversation>('/api/community-market/conversations', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify({ listingId }),
});

export const fetchCommunityMessagesApi = async (token: string, conversationId: string): Promise<{ conversation: CommunityConversation; messages: CommunityMessage[] }> => request<{ conversation: CommunityConversation; messages: CommunityMessage[] }>(`/api/community-market/conversations/${encodeURIComponent(conversationId)}/messages`, {
  headers: { Authorization: `Bearer ${token}` },
});

export const sendCommunityMessageApi = async (token: string, conversationId: string, body: string): Promise<CommunityMessage> => request<CommunityMessage>(`/api/community-market/conversations/${encodeURIComponent(conversationId)}/messages`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify({ body }),
});

export const trackCommunityPromotionEventApi = (targetId: string, targetType: 'community_listing' | 'digital_asset', eventType: 'impression' | 'click', visitorId: string) => request<void>('/api/community-market/promotions/events', {
  method: 'POST',
  body: JSON.stringify({ targetId, targetType, eventType, visitorId }),
});

export const fetchCommunityListingApi = async (id: string): Promise<CommunityListing> => {
  return request<CommunityListing>(`/api/community-market/listings/${encodeURIComponent(id)}`);
};

export const fetchCommunityListingReviewsApi = async (id: string): Promise<CommunityListingReviewSummary> =>
  request<CommunityListingReviewSummary>(`/api/community-market/listings/${encodeURIComponent(id)}/reviews`);

export const fetchMyCommunityListingReviewApi = async (token: string, id: string): Promise<CommunityListingReview | null> =>
  request<CommunityListingReview | null>(`/api/community-market/listings/${encodeURIComponent(id)}/reviews/mine`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const saveCommunityListingReviewApi = async (
  token: string,
  id: string,
  rating: number,
  comment: string,
): Promise<CommunityListingReview> => request<CommunityListingReview>(`/api/community-market/listings/${encodeURIComponent(id)}/reviews`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify({ rating, comment }),
});

export const fetchRelatedCommunityListingsApi = async (id: string): Promise<CommunityListing[]> => {
  return request<CommunityListing[]>(`/api/community-market/listings/${encodeURIComponent(id)}/related`);
};

export const fetchShopsApi = async (page = 1, limit = 50): Promise<PaginatedList<ShopProfile>> => {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  return requestList<ShopProfile>(`/api/store/shops?${query.toString()}`, page, limit);
};

export const fetchShopApi = async (slug: string): Promise<ShopProfile> =>
  request<ShopProfile>(`/api/store/shops/${encodeURIComponent(slug)}`);

export const fetchShopProductsApi = async (slug: string, page = 1, limit = 50): Promise<PaginatedList<ShopProduct>> => {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  return requestList<ShopProduct>(`/api/store/shops/${encodeURIComponent(slug)}/products?${query.toString()}`, page, limit);
};

export const fetchShopProductApi = async (shopSlug: string, productSlug: string): Promise<{ product: ShopProduct; shop: ShopProfile }> =>
  request<{ product: ShopProduct; shop: ShopProfile }>(`/api/store/shops/${encodeURIComponent(shopSlug)}/products/${encodeURIComponent(productSlug)}`);

export const createShopProductApi = async (token: string, payload: CreateShopProductPayload): Promise<ShopProduct> =>
  request<ShopProduct>('/api/store/my-shop/products', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token },
    body: JSON.stringify(payload),
  });

export const uploadShopProductImageApi = async (
  token: string,
  photo: { uri: string; fileName?: string | null; mimeType?: string | null },
): Promise<string> => {
  const body = new FormData();
  const type = photo.mimeType || 'image/jpeg';
  body.append('image', {
    uri: photo.uri,
    name: photo.fileName || `shop-product.${type.split('/')[1] || 'jpg'}`,
    type,
  } as never);
  const result = await request<{ url: string }>('/api/store/my-shop/products/image', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token },
    body,
  });
  return result.url;
};

export const deleteShopProductApi = async (token: string, productId: string): Promise<void> =>
  request<void>(`/api/store/my-shop/products/${encodeURIComponent(productId)}`, {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + token },
  });

export const fetchMyShopApi = async (token: string): Promise<OwnerShopResponse | null> =>
  request<OwnerShopResponse | null>('/api/store/my-shop', {
    headers: { Authorization: `Bearer ${token}` },
  });

export const createShopApi = async (
  token: string,
  payload: ShopApplicationPayload,
  banner?: { uri: string; fileName?: string | null; mimeType?: string | null },
  applicationId?: string,
): Promise<OwnerShopResponse> => {
  const body = new FormData();
  body.append('shopType', payload.shopType);
  body.append('businessName', payload.businessName);
  body.append('address', payload.address);
  body.append('contactPhone', payload.contactPhone);
  body.append('description', payload.description || '');
  if (applicationId) body.append('applicationId', applicationId);
  if (banner) {
    const mimeType = banner.mimeType || 'image/jpeg';
    body.append('banner', {
      uri: banner.uri,
      name: banner.fileName || `shop-banner.${mimeType.split('/')[1] || 'jpg'}`,
      type: mimeType,
    } as never);
  }
  return request<OwnerShopResponse>('/api/store/shops', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
};

export const updateMyShopApi = async (
  token: string,
  payload: ShopApplicationPayload,
): Promise<OwnerShopResponse> => request<OwnerShopResponse>('/api/store/my-shop', {
  method: 'PATCH',
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify(payload),
});

export const deleteMyShopApi = async (token: string): Promise<void> =>
  request<void>('/api/store/my-shop', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

export const fetchShopAppointmentsApi = async (slug: string): Promise<ShopAppointment[]> =>
  request<ShopAppointment[]>(`/api/store/shops/${encodeURIComponent(slug)}/appointments`);

export const fetchMyShopAppointmentsApi = async (token: string): Promise<ShopAppointment[]> =>
  request<ShopAppointment[]>('/api/store/my-shop/appointments', {
    headers: { Authorization: `Bearer ${token}` },
  });

export const fetchMyBookedShopAppointmentsApi = async (token: string): Promise<ShopAppointment[]> =>
  request<ShopAppointment[]>('/api/store/my-shop/bookings', {
    headers: { Authorization: `Bearer ${token}` },
  });

export const createShopAppointmentApi = async (
  token: string,
  payload: CreateShopAppointmentPayload,
): Promise<ShopAppointment> => request<ShopAppointment>('/api/store/my-shop/appointments', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify(payload),
});

export const bookShopAppointmentApi = async (
  token: string,
  slug: string,
  appointmentId: string,
): Promise<ShopAppointment> => request<ShopAppointment>(
  `/api/store/shops/${encodeURIComponent(slug)}/appointments/${encodeURIComponent(appointmentId)}/book`,
  {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  },
);

export const updateShopAppointmentApi = async (
  token: string,
  appointmentId: string,
  status: Extract<ShopAppointmentStatus, 'confirmed' | 'rejected' | 'cancelled'>,
  cancellationReason = '',
): Promise<ShopAppointment> => request<ShopAppointment>(
  `/api/store/my-shop/appointments/${encodeURIComponent(appointmentId)}`,
  {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status, cancellationReason }),
  },
);

export const deleteShopAppointmentApi = async (token: string, appointmentId: string): Promise<void> =>
  request<void>(`/api/store/my-shop/appointments/${encodeURIComponent(appointmentId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

export interface CommunityPromotionDuration {
  key: 'day' | 'week' | 'month';
  label: string;
  days: 1 | 7 | 30;
  price: number;
}

export const fetchCommunityPromotionPricingApi = async (): Promise<CommunityPromotionDuration[]> => {
  return request<CommunityPromotionDuration[]>('/api/community-market/promotions/pricing');
};

type NativeFilePart = { uri: string; name: string; type: string };
type NativeMultipartFormData = FormData & {
  append(name: string, value: string | Blob | NativeFilePart, fileName?: string): void;
};

const createCommunityListingFormData = async (
  payload: Pick<CommunityListing, 'title' | 'category' | 'description' | 'price' | 'condition' | 'isSold' | 'phone'>,
  photos: { uri: string; fileName?: string | null; mimeType?: string | null }[],
): Promise<FormData> => {
  const body = new FormData() as NativeMultipartFormData;
  body.append('title', payload.title);
  body.append('category', payload.category);
  body.append('description', payload.description);
  body.append('price', String(payload.price));
  body.append('condition', payload.condition);
  body.append('isSold', String(payload.isSold));
  body.append('phone', payload.phone);
  for (const [index, photo] of photos.entries()) {
    const type = photo.mimeType || 'image/jpeg';
    const name = photo.fileName || `community-${index + 1}.${type.split('/')[1] || 'jpg'}`;
    if (Platform.OS === 'web') {
      const imageResponse = await fetch(photo.uri);
      if (!imageResponse.ok) throw new Error(`Could not read selected photo ${index + 1}.`);
      body.append('images', await imageResponse.blob(), name);
    } else {
      body.append('images', { uri: photo.uri, name, type });
    }
  }
  return body;
};

export const createCommunityListingApi = async (
  token: string,
  payload: Pick<CommunityListing, 'title' | 'category' | 'description' | 'price' | 'condition' | 'isSold' | 'phone'>,
  photos: { uri: string; fileName?: string | null; mimeType?: string | null }[],
): Promise<CommunityListing> => {
  const body = await createCommunityListingFormData(payload, photos);
  return request<CommunityListing>('/api/community-market/listings', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
};

export const updateCommunityListingApi = async (
  token: string,
  id: string,
  payload: Pick<CommunityListing, 'title' | 'category' | 'description' | 'price' | 'condition' | 'isSold' | 'phone'>,
  photos: { uri: string; fileName?: string | null; mimeType?: string | null }[],
): Promise<CommunityListing> => {
  const body = await createCommunityListingFormData(payload, photos);
  return request<CommunityListing>(`/api/community-market/listings/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
};

export const deleteCommunityListingApi = async (token: string, id: string): Promise<{ refundedAmount: number }> => {
  return request<{ refundedAmount: number }>(`/api/community-market/listings/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateCommunityListingSoldApi = async (token: string, id: string, isSold: boolean): Promise<CommunityListing> => {
  return request<CommunityListing>(`/api/community-market/listings/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ isSold }),
  });
};

export const fetchStoreOrdersApi = async (token: string, page = 1, limit = 20): Promise<PaginatedList<StoreOrder>> => {
  return requestList<StoreOrder>(`/api/store/orders?page=${page}&limit=${limit}`, page, limit, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const fetchStoreOrderApi = async (token: string, orderNumber: string): Promise<StoreOrder> => {
  return request<StoreOrder>(`/api/store/orders/${encodeURIComponent(orderNumber)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const createStoreOrderApi = async (token: string, payload: CreateStoreOrderPayload): Promise<StoreOrder> => {
  return request<StoreOrder>(`/api/store/orders`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
};
