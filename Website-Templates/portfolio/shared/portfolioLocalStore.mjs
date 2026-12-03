const SESSION_KEY = "creatorhub-portfolio-session";
const USERS_KEY = "creatorhub-portfolio-users";
const REQUESTS_KEY = "creatorhub-portfolio-review-requests";
const SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000;
const handlePattern = /^[a-z0-9](?:[a-z0-9-]{0,30}[a-z0-9])?$/;
const reviewStatuses = new Set(["requested", "confirmed", "declined", "completed"]);

function getStorage() {
  if (typeof window === "undefined" || !window.localStorage) {
    throw new Error("CreatorHub local accounts are available in the browser only.");
  }
  return window.localStorage;
}

function readList(key) {
  const saved = getStorage().getItem(key);
  if (saved === null) return [];
  let value;
  try {
    value = JSON.parse(saved);
  } catch (error) {
    throw new Error(`Could not read local ${key} data. Clear this browser's CreatorHub demo data and try again.`, { cause: error });
  }
  if (!Array.isArray(value)) throw new Error(`Local ${key} data is invalid.`);
  return value;
}

function writeList(key, value) {
  getStorage().setItem(key, JSON.stringify(value));
}

function createId() {
  if (!window.crypto?.randomUUID) throw new Error("Secure random IDs are unavailable in this browser.");
  return window.crypto.randomUUID();
}

function normalizeEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
  return email;
}

function requiredText(value, label, minLength, maxLength) {
  const text = String(value || "").trim();
  if (text.length < minLength || text.length > maxLength) {
    throw new Error(`${label} must be between ${minLength} and ${maxLength} characters.`);
  }
  return text;
}

function safeUser(user) {
  const { passwordHash, passwordSalt, ...publicFields } = user;
  return publicFields;
}

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) throw new Error("Secure password hashing is unavailable in this browser. Use HTTPS or localhost.");
  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await window.crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: new TextEncoder().encode(salt),
    iterations: 120000,
    hash: "SHA-256",
  }, key, 256);
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function createSession(user) {
  return {
    token: createId(),
    storage: "local",
    expiresAt: Date.now() + SESSION_MAX_AGE_MS,
    user: safeUser(user),
  };
}

function getRequiredUser(role) {
  const session = getPortfolioSession();
  if (!session) throw new Error("Sign in to continue.");
  if (session.user.role !== role) throw new Error(`A ${role} account is required for this page.`);
  return session.user;
}

export function getPortfolioSession() {
  if (typeof window === "undefined") return null;
  const storage = window.localStorage;
  const saved = storage.getItem(SESSION_KEY);
  if (!saved) return null;
  let session;
  try {
    session = JSON.parse(saved);
  } catch (error) {
    storage.removeItem(SESSION_KEY);
    console.error("Could not read the CreatorHub session:", error);
    return null;
  }
  if (
    session?.storage !== "local" ||
    typeof session.token !== "string" ||
    !session.user ||
    !["admin", "client"].includes(session.user.role) ||
    !Number.isFinite(session.expiresAt) ||
    session.expiresAt <= Date.now()
  ) {
    storage.removeItem(SESSION_KEY);
    return null;
  }
  return session;
}

export function savePortfolioSession(session) {
  if (session?.storage !== "local" || !session?.token || !session?.user?.role) {
    throw new Error("The local CreatorHub account returned an invalid session.");
  }
  getStorage().setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearPortfolioSession() {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
}

async function register(body, role) {
  const name = requiredText(body.name, "Name", 2, 100);
  const email = normalizeEmail(body.email);
  const password = requiredText(body.password, "Password", 8, 200);
  const users = readList(USERS_KEY);
  if (users.some((user) => user.email === email)) throw new Error("An account with this email already exists.");

  let handle = "";
  if (role === "client") {
    handle = requiredText(body.handle, "Creator handle", 2, 32).toLowerCase();
    if (!handlePattern.test(handle)) throw new Error("Use 2–32 letters, numbers, or internal hyphens for your creator handle.");
    if (users.some((user) => user.handle === handle)) throw new Error("That creator handle is already taken.");
  } else if (role === "admin" && users.some((user) => user.role === "admin")) {
    throw new Error("A local administrator has already been set up in this browser.");
  }

  const passwordSalt = createId();
  const user = {
    id: createId(),
    name,
    email,
    ...(handle ? { handle } : {}),
    role,
    passwordSalt,
    passwordHash: await hashPassword(password, passwordSalt),
    createdAt: new Date().toISOString(),
  };
  writeList(USERS_KEY, [...users, user]);
  return createSession(user);
}

async function login({ email: inputEmail, password, role = "client" }) {
  if (!["admin", "client"].includes(role)) throw new Error("Choose a valid account type.");
  const email = normalizeEmail(inputEmail);
  const users = readList(USERS_KEY);
  const user = users.find((item) => item.email === email && item.role === role);
  if (!user || typeof password !== "string" || await hashPassword(password, user.passwordSalt) !== user.passwordHash) {
    throw new Error("Email or password is incorrect.");
  }
  return createSession(user);
}

function validatePortfolioUrl(value) {
  if (!value) return "";
  const portfolioUrl = requiredText(value, "Portfolio URL", 1, 500);
  let parsed;
  try {
    parsed = new URL(portfolioUrl);
  } catch {
    throw new Error("Enter a valid portfolio URL.");
  }
  if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Portfolio URL must use HTTPS or HTTP.");
  return portfolioUrl;
}

export const portfolioApi = {
  login,
  signup: (body) => register(body, "client"),
  signupAdmin: (body) => register(body, "admin"),
  me: async () => {
    const session = getPortfolioSession();
    if (!session) throw new Error("Sign in to continue.");
    return { user: session.user };
  },
  clientDashboard: async () => {
    const user = getRequiredUser("client");
    const reviewRequests = readList(REQUESTS_KEY)
      .filter((item) => item.clientId === user.id)
      .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
    return { user, reviewRequests };
  },
  createReviewRequest: async (body) => {
    const user = getRequiredUser("client");
    const reviewRequest = {
      id: createId(),
      clientId: user.id,
      clientName: user.name,
      clientEmail: user.email,
      goal: requiredText(body.goal, "Review goals", 10, 2000),
      portfolioUrl: validatePortfolioUrl(body.portfolioUrl),
      status: "requested",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    writeList(REQUESTS_KEY, [...readList(REQUESTS_KEY), reviewRequest]);
    return { reviewRequest };
  },
  adminDashboard: async () => {
    getRequiredUser("admin");
    const clients = readList(USERS_KEY).filter((user) => user.role === "client");
    const reviewRequests = readList(REQUESTS_KEY)
      .slice()
      .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
    return {
      stats: {
        clients: clients.length,
        totalRequests: reviewRequests.length,
        requested: reviewRequests.filter((item) => item.status === "requested").length,
      },
      clients: clients.map(safeUser),
      reviewRequests,
    };
  },
  updateReviewRequest: async (id, status) => {
    getRequiredUser("admin");
    if (!reviewStatuses.has(status) || status === "requested") {
      throw new Error("Choose confirmed, declined, or completed.");
    }
    let updatedRequest;
    const reviewRequests = readList(REQUESTS_KEY).map((item) => {
      if (item.id !== id) return item;
      updatedRequest = { ...item, status, updatedAt: new Date().toISOString() };
      return updatedRequest;
    });
    if (!updatedRequest) throw new Error("Review request not found.");
    writeList(REQUESTS_KEY, reviewRequests);
    return { reviewRequest: updatedRequest };
  },
};
