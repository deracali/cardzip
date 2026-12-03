import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const STORAGE_KEY = 'supportpulse.customer.v1';

const defaultArticles = [
  {
    id: 'refund-policy',
    title: 'Refunds and returns',
    category: 'Orders',
    updatedAt: '2026-11-24',
    body: 'Customers can request a return within 30 days of delivery. Once the return is received, refunds are sent to the original payment method in 5–7 business days. Sale items are final unless damaged.',
  },
  {
    id: 'shipping-times',
    title: 'Shipping and delivery',
    category: 'Shipping',
    updatedAt: '2026-11-22',
    body: 'Standard shipping usually arrives in 3–5 business days. Express shipping takes 1–2 business days. Tracking links are emailed as soon as an order ships.',
  },
  {
    id: 'account-access',
    title: 'Reset your password',
    category: 'Account',
    updatedAt: '2026-11-20',
    body: 'Choose “Forgot password” on the sign-in page and enter the email address on your account. The reset link expires after 30 minutes. Check spam if it does not arrive.',
  },
  {
    id: 'billing-plans',
    title: 'Plans and billing',
    category: 'Billing',
    updatedAt: '2026-11-18',
    body: 'Plans renew monthly on the date you subscribed. Workspace owners can update billing details or cancel from Settings → Billing. Cancellations stay active until the end of the billing period.',
  },
];

const defaultTickets = [
  {
    id: 'SP-2841',
    customer: 'Maya Chen',
    email: 'maya.chen@example.com',
    initials: 'MC',
    subject: 'Refund still hasn’t arrived',
    preview: 'I returned the jacket last week and haven’t seen the refund yet.',
    channel: 'Email',
    priority: 'High',
    status: 'Needs review',
    time: '4 min ago',
    messages: [
      { id: 'm1', sender: 'Maya Chen', role: 'customer', time: '10:24 AM', text: 'Hi, I returned the jacket last week and haven’t seen the refund yet. Can you check the status?' },
      { id: 'm2', sender: 'SupportPulse AI', role: 'assistant', time: '10:25 AM', text: 'I can help with that. I’m checking our refund timeline and will make sure this gets to the right person.' },
    ],
  },
  {
    id: 'SP-2839',
    customer: 'Jordan Lee',
    email: 'jordan.lee@example.com',
    initials: 'JL',
    subject: 'Where is my order?',
    preview: 'Order #84219 has not had a tracking update since Monday.',
    channel: 'Live chat',
    priority: 'Normal',
    status: 'Open',
    time: '18 min ago',
    messages: [
      { id: 'm1', sender: 'Jordan Lee', role: 'customer', time: '10:10 AM', text: 'Order #84219 has not had a tracking update since Monday. Is it still on the way?' },
    ],
  },
  {
    id: 'SP-2836',
    customer: 'Priya Patel',
    email: 'priya.patel@example.com',
    initials: 'PP',
    subject: 'Can’t sign in to my account',
    preview: 'The password reset email never showed up in my inbox.',
    channel: 'Email',
    priority: 'Normal',
    status: 'Open',
    time: '32 min ago',
    messages: [
      { id: 'm1', sender: 'Priya Patel', role: 'customer', time: '9:56 AM', text: 'The password reset email never showed up in my inbox. I checked spam too.' },
    ],
  },
  {
    id: 'SP-2832',
    customer: 'Noah Williams',
    email: 'noah.williams@example.com',
    initials: 'NW',
    subject: 'Question about my subscription',
    preview: 'If I cancel today, do I lose access right away?',
    channel: 'Web form',
    priority: 'Low',
    status: 'Resolved',
    time: '1 hr ago',
    messages: [
      { id: 'm1', sender: 'Noah Williams', role: 'customer', time: '9:14 AM', text: 'If I cancel my subscription today, do I lose access right away?' },
      { id: 'm2', sender: 'Alex Morgan', role: 'agent', time: '9:18 AM', text: 'Your plan stays active until the end of your current billing period. You can cancel any time from Settings → Billing.' },
    ],
  },
];

export const initialSupportState = {
  accounts: [
    { email: 'alex@northstar.com', password: 'support123', name: 'Alex Morgan', company: 'Northstar Goods', role: 'Workspace owner' },
  ],
  user: null,
  onboardingComplete: false,
  tickets: defaultTickets,
  articles: defaultArticles,
  preferences: { aiAutoDraft: true, reviewBeforeSend: true, emailAlerts: true },
  generationCount: 18,
};

const getStorageItem = async () => {
  if (Platform.OS === 'web') return globalThis.localStorage?.getItem(STORAGE_KEY) ?? null;
  return AsyncStorage.getItem(STORAGE_KEY);
};

const setStorageItem = async (value) => {
  if (Platform.OS === 'web') {
    if (!globalThis.localStorage) throw new Error('Local storage is unavailable in this browser.');
    globalThis.localStorage.setItem(STORAGE_KEY, value);
    return;
  }
  await AsyncStorage.setItem(STORAGE_KEY, value);
};

const removeStorageItem = async () => {
  if (Platform.OS === 'web') {
    if (!globalThis.localStorage) throw new Error('Local storage is unavailable in this browser.');
    globalThis.localStorage.removeItem(STORAGE_KEY);
    return;
  }
  await AsyncStorage.removeItem(STORAGE_KEY);
};

export const loadSupportState = async () => {
  const saved = await getStorageItem();
  if (!saved) return initialSupportState;
  const parsed = JSON.parse(saved);
  return {
    ...initialSupportState,
    ...parsed,
    accounts: Array.isArray(parsed.accounts) ? parsed.accounts : initialSupportState.accounts,
    tickets: Array.isArray(parsed.tickets) ? parsed.tickets : defaultTickets,
    articles: Array.isArray(parsed.articles) ? parsed.articles : defaultArticles,
    preferences: { ...initialSupportState.preferences, ...parsed.preferences },
  };
};

export const saveSupportState = (state) => setStorageItem(JSON.stringify(state));
export const clearSupportState = removeStorageItem;

export const createLocalReply = (question, articles = defaultArticles) => {
  const message = String(question || '').toLowerCase();
  const matches = [
    { keys: ['refund', 'return', 'money back'], articleId: 'refund-policy', answer: 'I’m sorry you’re still waiting on your refund. Once your return is received, refunds usually take 5–7 business days to appear on the original payment method. If it has been longer, reply with your order number and I’ll have our team look into it.' },
    { keys: ['ship', 'deliver', 'tracking', 'order'], articleId: 'shipping-times', answer: 'Thanks for checking in! Standard delivery usually takes 3–5 business days, and express delivery takes 1–2. Your tracking link is sent by email when the order ships. If you share your order number, I can help the team check the latest update.' },
    { keys: ['password', 'sign in', 'login', 'account'], articleId: 'account-access', answer: 'Let’s get you back into your account. Select “Forgot password” on the sign-in page and check your inbox and spam folder for the reset link. It expires after 30 minutes, so request a fresh one if needed.' },
    { keys: ['billing', 'subscription', 'plan', 'cancel', 'charge'], articleId: 'billing-plans', answer: 'Your subscription renews monthly. If you cancel, you’ll keep access through the end of your current billing period. The workspace owner can manage the plan under Settings → Billing.' },
  ];
  const match = matches.find((entry) => entry.keys.some((keyword) => message.includes(keyword)));
  if (!match) {
    return {
      text: 'Thanks for reaching out. I’ve captured your message and flagged it for our support team so we can give you an accurate answer. Could you share a little more detail about what happened?',
      source: null,
    };
  }
  return {
    text: match.answer,
    source: articles.find((article) => article.id === match.articleId) || null,
  };
};

export const createId = (prefix) => `${prefix}-${Date.now().toString(36)}`;
