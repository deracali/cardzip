"use client";

type PortalRole = "client" | "admin";
type ReviewStatus = "requested" | "confirmed" | "declined" | "completed";

export type PortfolioUser = {
  id: string;
  name: string;
  email: string;
  handle?: string | null;
  role: PortalRole;
  createdAt: string;
};

type PortalSession = {
  token: string;
  user: PortfolioUser;
  storage: "api";
};

export type ReviewRequest = {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  goal: string;
  portfolioUrl: string;
  status: ReviewStatus;
  createdAt: string;
  updatedAt: string;
};

export type ClientDashboardData = {
  user: PortfolioUser;
  reviewRequests: ReviewRequest[];
};

export type AdminDashboardData = {
  stats: {
    clients: number;
    totalRequests: number;
    requested: number;
  };
  clients: PortfolioUser[];
  reviewRequests: ReviewRequest[];
};

class PortfolioApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "PortfolioApiError";
    this.status = status;
  }
}

const SESSION_KEY = "creatorhub-portfolio-api-session";
const API_BASE_URL = (process.env.NEXT_PUBLIC_PORTFOLIO_API_URL || "http://localhost:5700/api").replace(/\/+$/, "");

function isPortalRole(value: unknown): value is PortalRole {
  return value === "client" || value === "admin";
}

function isPortfolioUser(value: unknown): value is PortfolioUser {
  return typeof value === "object" &&
    value !== null &&
    "id" in value && typeof value.id === "string" &&
    "name" in value && typeof value.name === "string" &&
    "email" in value && typeof value.email === "string" &&
    "role" in value && isPortalRole(value.role) &&
    "createdAt" in value && typeof value.createdAt === "string";
}

function isPortalSession(value: unknown): value is PortalSession {
  return typeof value === "object" &&
    value !== null &&
    "token" in value && typeof value.token === "string" && value.token.length > 0 &&
    "user" in value && isPortfolioUser(value.user) &&
    "storage" in value && value.storage === "api";
}

export function getPortfolioSession(): PortalSession | null {
  if (typeof window === "undefined") return null;
  const saved = window.localStorage.getItem(SESSION_KEY);
  if (!saved) return null;

  let session: unknown;
  try {
    session = JSON.parse(saved);
  } catch (error) {
    window.localStorage.removeItem(SESSION_KEY);
    console.error("Could not read the CreatorHub API session:", error);
    return null;
  }

  if (!isPortalSession(session)) {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }

  return session;
}

export function savePortfolioSession(session: PortalSession): void {
  if (!isPortalSession(session)) {
    throw new Error("The Portfolio API returned an invalid session.");
  }
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearPortfolioSession(): void {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
}

async function request<T>(
  path: string,
  options: { method?: "GET" | "POST" | "PATCH"; body?: unknown; authenticated?: boolean } = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers["Content-Type"] = "application/json";

  if (options.authenticated) {
    const session = getPortfolioSession();
    if (!session) throw new Error("Sign in to continue.");
    headers.Authorization = `Bearer ${session.token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/${path}`, {
      method: options.method || "GET",
      headers,
      ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) }),
    });
  } catch (error) {
    throw new Error(`Could not reach the CreatorHub API at ${API_BASE_URL}. Check that the backend is running and the URL is configured.`, { cause: error });
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error("The CreatorHub API returned an invalid response.", { cause: error });
  }

  if (!response.ok) {
    const message = typeof data === "object" && data !== null && "error" in data && typeof data.error === "string"
      ? data.error
      : `The CreatorHub API request failed (${response.status}).`;
    throw new PortfolioApiError(message, response.status);
  }
  return data as T;
}

type SessionResponse = {
  token: string;
  user: PortfolioUser;
};

function toPortalSession(response: SessionResponse): PortalSession {
  if (typeof response.token !== "string" || !response.token || !isPortfolioUser(response.user)) {
    throw new Error("The CreatorHub API returned an invalid session.");
  }
  return { ...response, storage: "api" };
}

export const portfolioApi = {
  login: async ({ email, password, role = "client" }: { email: string; password: string; role?: PortalRole }) => {
    const response = await request<SessionResponse>("auth/login", {
      method: "POST",
      body: { email, password, role },
    });
    return toPortalSession(response);
  },
  signup: async (body: { name: string; handle: string; email: string; password: string }) => {
    const response = await request<SessionResponse>("auth/signup", { method: "POST", body });
    return toPortalSession(response);
  },
  me: () => request<{ user: PortfolioUser }>("auth/me", { authenticated: true }),
  clientDashboard: () => request<ClientDashboardData>("client/dashboard", { authenticated: true }),
  createReviewRequest: (body: { goal: string; portfolioUrl: string }) =>
    request<{ reviewRequest: ReviewRequest }>("client/review-requests", {
      method: "POST",
      body,
      authenticated: true,
    }),
  adminDashboard: () => request<AdminDashboardData>("admin/dashboard", { authenticated: true }),
  updateReviewRequest: (id: string, status: Exclude<ReviewStatus, "requested">) =>
    request<{ reviewRequest: ReviewRequest }>(`admin/review-requests/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: { status },
      authenticated: true,
    }),
};
