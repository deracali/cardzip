import AsyncStorage from '@react-native-async-storage/async-storage';

export type Asset = {
  id: string;
  type: string;
  title: string;
  content: string;
  status: 'Draft' | 'Ready' | 'Published';
  score: number;
  createdAt: string;
};

export type Project = {
  id: string;
  title: string;
  sourceUrl: string;
  sourceType: string;
  createdAt: string;
  status: 'Processing' | 'Completed' | 'Draft';
  progress: number;
  duration: string;
  language: string;
  outputs: string[];
  transcript: string;
  assets: Asset[];
};

export type AppSettings = {
  autoGenerate: boolean;
  pushNotifications: boolean;
  weeklyEmail: boolean;
  captionStyle: string;
};

const keys = {
  projects: 'remixai.projects.v1',
  session: 'remixai.session.v1',
  settings: 'remixai.settings.v1',
  plan: 'remixai.plan.v1',
  notices: 'remixai.notices.v1',
};

const now = new Date().toISOString();
const sampleProjects: Project[] = [
  {
    id: 'demo-saas-growth',
    title: 'Scaling SaaS to $10M ARR',
    sourceUrl: 'https://www.youtube.com/watch?v=saas-growth',
    sourceType: 'YouTube',
    createdAt: now,
    status: 'Completed',
    progress: 100,
    duration: '1h 14m',
    language: 'English',
    outputs: ['Short Clips', 'Social Threads', 'Blog Post', 'Newsletter'],
    transcript: 'Welcome back. Today we are breaking down the decisions that helped us scale a SaaS business to ten million dollars in annual recurring revenue. The biggest lesson was to focus on customer retention before increasing acquisition spend.',
    assets: [
      { id: 'asset-clip-1', type: 'Short Clip', title: 'Retention before acquisition', content: 'The biggest lesson was to focus on customer retention before increasing acquisition spend.', status: 'Ready', score: 96, createdAt: now },
      { id: 'asset-thread-1', type: 'Social Thread', title: '5 lessons from scaling SaaS', content: '1. Retention comes first.\\n2. Talk to customers weekly.\\n3. Keep your activation path short.\\n4. Make onboarding measurable.\\n5. Scale acquisition after the product retains.', status: 'Draft', score: 91, createdAt: now },
      { id: 'asset-blog-1', type: 'Blog Post', title: 'A practical guide to SaaS retention', content: 'A practical guide to building durable SaaS growth by improving customer retention, activation, and onboarding.', status: 'Draft', score: 88, createdAt: now },
      { id: 'asset-newsletter-1', type: 'Newsletter', title: 'Retention is your growth engine', content: 'Before you spend more on acquisition, make sure your customers are getting lasting value. Retention compounds.', status: 'Draft', score: 84, createdAt: now },
    ],
  },
  {
    id: 'demo-creator-economy',
    title: 'The Creator Economy in 2026',
    sourceUrl: 'https://example.com/podcast/creator-economy',
    sourceType: 'Podcast',
    createdAt: now,
    status: 'Processing',
    progress: 62,
    duration: '42m',
    language: 'English',
    outputs: ['Short Clips', 'Newsletter'],
    transcript: 'The creator economy is changing quickly. Independent creators are building sustainable businesses by combining community, memberships, and useful educational content.',
    assets: [],
  },
];

const readJson = async <T,>(key: string, fallback: T): Promise<T> => {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Unable to parse local RemixAI data for ${key}`, error);
    throw new Error('Saved app data is invalid. Export or clear the app’s local data before continuing.');
  }
};

export const getProjects = async (): Promise<Project[]> => {
  const projects = await readJson<Project[] | null>(keys.projects, null);
  if (projects) return projects;
  await AsyncStorage.setItem(keys.projects, JSON.stringify(sampleProjects));
  return sampleProjects;
};

export const getProject = async (id: string): Promise<Project | undefined> =>
  (await getProjects()).find((project) => project.id === id);

export const saveProject = async (project: Project): Promise<void> => {
  const projects = await getProjects();
  const next = [project, ...projects.filter((item) => item.id !== project.id)];
  await AsyncStorage.setItem(keys.projects, JSON.stringify(next));
};

export const updateProject = async (id: string, patch: Partial<Project>): Promise<Project | undefined> => {
  const projects = await getProjects();
  const existing = projects.find((project) => project.id === id);
  if (!existing) return undefined;
  const updated = { ...existing, ...patch };
  await AsyncStorage.setItem(keys.projects, JSON.stringify(
    projects.map((project) => project.id === id ? updated : project),
  ));
  return updated;
};

export const removeProject = async (id: string): Promise<void> => {
  const projects = await getProjects();
  await AsyncStorage.setItem(keys.projects, JSON.stringify(projects.filter((project) => project.id !== id)));
};

export const getSession = async (): Promise<{ name: string; email: string } | null> =>
  readJson<{ name: string; email: string } | null>(keys.session, null);

export const saveSession = async (name: string, email: string): Promise<void> =>
  AsyncStorage.setItem(keys.session, JSON.stringify({ name, email }));

export const clearSession = async (): Promise<void> => AsyncStorage.removeItem(keys.session);

export const getSettings = async (): Promise<AppSettings> =>
  readJson(keys.settings, {
    autoGenerate: true,
    pushNotifications: true,
    weeklyEmail: false,
    captionStyle: 'Bold & punchy',
  });

export const saveSettings = async (settings: AppSettings): Promise<void> =>
  AsyncStorage.setItem(keys.settings, JSON.stringify(settings));

export const getPlan = async (): Promise<string> => {
  const plan = await AsyncStorage.getItem(keys.plan);
  return plan || 'Creator';
};

export const savePlan = async (plan: string): Promise<void> => AsyncStorage.setItem(keys.plan, plan);

export const getNotices = async (): Promise<string[]> =>
  readJson(keys.notices, ['Your first project is ready to explore.', 'Welcome to RemixAI Creator.']);

export const addNotice = async (message: string): Promise<void> => {
  const notices = await getNotices();
  await AsyncStorage.setItem(keys.notices, JSON.stringify([message, ...notices].slice(0, 30)));
};

export const clearNotices = async (): Promise<void> => AsyncStorage.setItem(keys.notices, JSON.stringify([]));
