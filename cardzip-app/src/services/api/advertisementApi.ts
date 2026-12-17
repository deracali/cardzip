import { API_BASE_URL } from './config';
import { connectionReason, responseReason } from './httpError';

export interface AdPlacement {
  key: string;
  name: string;
  platform: 'website' | 'app';
  location: string;
  format: 'wide' | 'square' | 'side';
  description: string;
  active: boolean;
  bookable: boolean;
  checkoutAvailable: boolean;
  durationPrices: { months: 1 | 12; price: number }[];
  nextAvailableAt: string;
}

export interface AdCampaign {
  _id: string;
  title: string;
  copy: string;
  imageUrl: string;
  destinationUrl: string;
  placementName: string;
  months: 1 | 12;
  startAt: string;
  endAt: string;
  status: string;
  displayStatus?: string;
  reviewNote?: string;
  refundStatus?: 'not_required' | 'pending' | 'completed' | 'failed';
  refundReference?: string;
  refundFailureReason?: string;
  impressions?: number;
  clicks?: number;
  clickThroughRate?: number;
}

export interface PushAdCampaign {
  _id: string;
  title: string;
  body: string;
  requestedSendAt: string;
  scheduledAt?: string | null;
  amount: number;
  status: 'pending_payment' | 'pending_review' | 'scheduled' | 'sending' | 'sent' | 'rejected' | 'failed';
  reviewNote?: string;
  refundStatus?: 'not_required' | 'pending' | 'completed' | 'failed';
  refundReference?: string;
  refundFailureReason?: string;
  users?: number;
  devices?: number;
  accepted?: number;
  failed?: number;
  sentAt?: string | null;
}

const request = async <T>(path: string, token?: string, init?: RequestInit): Promise<T> => {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/store${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body && !(init.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init?.headers ?? {}),
      },
    });
  } catch (error) {
    throw new Error(`Could not reach Cardzip: ${connectionReason(error)}`);
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const message = responseReason(body, response);
    throw new Error(message);
  }
  return body.data as T;
};

export const fetchAdPlacementsApi = async () => request<AdPlacement[]>('/ads/placements');
export const fetchPushAdPricingApi = async () => request<{ fee: number }>('/ads/push-pricing');
export const createPushAdCampaignApi = (token: string, body: {
  title: string;
  body: string;
  destinationUrl?: string;
  requestedSendAt: string;
}) => request<{ campaignId: string; amount: number; requestedSendAt: string }>('/ads/push-campaigns', token, {
  method: 'POST',
  body: JSON.stringify(body),
});
export const payBannerAdWithWalletApi = (token: string, campaignId: string) => request<{
  campaign: AdCampaign;
  balance: number;
  currency: string;
}>(`/ads/campaigns/${encodeURIComponent(campaignId)}/pay-wallet`, token, {
  method: 'POST',
  body: JSON.stringify({}),
});
export const payPushAdWithWalletApi = (token: string, campaignId: string) => request<{
  campaign: PushAdCampaign;
  balance: number;
  currency: string;
}>(`/ads/push-campaigns/${encodeURIComponent(campaignId)}/pay-wallet`, token, {
  method: 'POST',
  body: JSON.stringify({}),
});
export const fetchMyPushAdCampaignsApi = (token: string) => request<PushAdCampaign[]>('/ads/my-push-campaigns?page=1&limit=20', token);
export const fetchCurrentAdApi = async (key: string) => request<AdCampaign | null>(`/ads/current/${encodeURIComponent(key)}`);
export const trackAdCampaignEventApi = (campaignId: string, eventType: 'impression' | 'click', visitorId: string) => request<void>(`/ads/campaigns/${encodeURIComponent(campaignId)}/events`, undefined, {
  method: 'POST',
  body: JSON.stringify({ eventType, visitorId }),
});
export const createAdCampaignApi = (token: string, body: {
  placementKey: string;
  months: number;
  title: string;
  copy: string;
  imageUrl: string;
  destinationUrl: string;
}) => request<{ campaignId: string; amount: number; startAt: string; endAt: string }>('/ads/campaigns', token, {
  method: 'POST',
  body: JSON.stringify(body),
});
export const uploadAdCreativeApi = (token: string, uri: string, fileName: string, mimeType: string) => {
  const body = new FormData();
  body.append('image', { uri, name: fileName, type: mimeType } as never);
  return request<{ url: string }>('/ads/images', token, { method: 'POST', body });
};
export const fetchMyAdCampaignsApi = (token: string) => request<AdCampaign[]>('/ads/my-campaigns?page=1&limit=20', token);
