import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { DEFAULT_SERVICE_PRICES, SERVICE_CATALOG } from './servicePricing';

const LEADS_KEY = 'speedlead.workspace.leads.v1';
const TEAM_KEY = 'speedlead.workspace.team.v1';
const PROFILE_KEY = 'speedlead.workspace.profile.v1';
const SETTINGS_KEY = 'speedlead.workspace.settings.v1';
const ASSISTANT_KEY = 'speedlead.workspace.assistant.v1';
const SERVICE_PRICES_KEY = 'speedlead.workspace.service-prices.v1';

const browserStorage = {
  async getItem(key) {
    if (typeof globalThis.localStorage === 'undefined') {
      throw new Error('Browser localStorage is unavailable.');
    }
    return globalThis.localStorage.getItem(key);
  },
  async setItem(key, value) {
    if (typeof globalThis.localStorage === 'undefined') {
      throw new Error('Browser localStorage is unavailable.');
    }
    globalThis.localStorage.setItem(key, value);
  },
};

const storage = Platform.OS === 'web' ? browserStorage : AsyncStorage;

const starterLeads = [
  {
    id: 'lead-1001',
    name: 'Chidi Benson',
    phone: '+234 803 555 0142',
    service: 'Emergency pipe leak',
    summary: 'Water is leaking through the bathroom ceiling.',
    location: 'GRA Phase 2, Port Harcourt',
    channel: 'SMS',
    status: 'new',
    priority: 'urgent',
    value: 85000,
    createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
  },
  {
    id: 'lead-1002',
    name: 'Amara Okafor',
    phone: '+234 806 555 0181',
    service: 'AC installation quote',
    summary: 'Needs an estimate for three split-unit ACs.',
    location: 'GRA Phase 3, Port Harcourt',
    channel: 'WhatsApp',
    status: 'contacted',
    priority: 'normal',
    value: 320000,
    createdAt: new Date(Date.now() - 44 * 60 * 1000).toISOString(),
  },
  {
    id: 'lead-1003',
    name: 'Tunde Bakare',
    phone: '+234 809 555 0166',
    service: 'AC maintenance',
    summary: 'Requested routine AC filter servicing.',
    location: 'Trans Amadi, Port Harcourt',
    channel: 'Google',
    status: 'booked',
    priority: 'normal',
    value: 45000,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    appointmentAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  },
];

const starterTeam = [
  { id: 'tech-1', name: 'Jude Nwosu', role: 'Senior HVAC Technician', phone: '+234 803 555 0191', available: true, jobs: 3 },
  { id: 'tech-2', name: 'Gift Eze', role: 'Plumbing Specialist', phone: '+234 806 555 0133', available: true, jobs: 2 },
  { id: 'tech-3', name: 'Emeka Obi', role: 'Field Technician', phone: '+234 809 555 0107', available: false, jobs: 4 },
];

const starterProfile = {
  businessName: 'Apex HVAC & Plumbing',
  ownerName: 'Alex Morgan',
  phone: '+234 803 555 0100',
  email: 'hello@apexservices.example',
  serviceArea: 'Port Harcourt, Rivers State',
  businessHours: 'Mon–Sat, 8:00 AM–6:00 PM',
};

const starterSettings = {
  autoReplyEnabled: true,
  emergencyAlertsEnabled: true,
  afterHoursEnabled: true,
};

async function getOrSeed(key, seed) {
  const stored = await storage.getItem(key);
  if (stored === null) {
    await storage.setItem(key, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(stored);
  } catch (error) {
    throw new Error(`Saved workspace data could not be read (${key}).`, { cause: error });
  }
}

async function save(key, value) {
  await storage.setItem(key, JSON.stringify(value));
}

export async function getLeads() {
  return getOrSeed(LEADS_KEY, starterLeads);
}

export async function createLead(details) {
  const leads = await getLeads();
  const lead = {
    id: `lead-${Date.now()}`,
    status: 'new',
    priority: 'normal',
    channel: 'Manual',
    value: 0,
    createdAt: new Date().toISOString(),
    ...details,
  };
  await save(LEADS_KEY, [lead, ...leads]);
  return lead;
}

export async function updateLead(leadId, changes) {
  const leads = await getLeads();
  const index = leads.findIndex((lead) => lead.id === leadId);
  if (index < 0) throw new Error('Lead not found.');
  const updatedLead = { ...leads[index], ...changes, updatedAt: new Date().toISOString() };
  const nextLeads = [...leads];
  nextLeads[index] = updatedLead;
  await save(LEADS_KEY, nextLeads);
  return nextLeads;
}

export async function getTeam() {
  return getOrSeed(TEAM_KEY, starterTeam);
}

export async function saveTeam(team) {
  await save(TEAM_KEY, team);
}

export async function getBusinessProfile() {
  return getOrSeed(PROFILE_KEY, starterProfile);
}

export async function saveBusinessProfile(profile) {
  await save(PROFILE_KEY, profile);
}

export async function getWorkspaceSettings() {
  return getOrSeed(SETTINGS_KEY, starterSettings);
}

export async function saveWorkspaceSettings(settings) {
  await save(SETTINGS_KEY, settings);
}

export async function getServicePrices() {
  const stored = await storage.getItem(SERVICE_PRICES_KEY);
  if (stored === null) {
    const defaults = { ...DEFAULT_SERVICE_PRICES };
    await save(SERVICE_PRICES_KEY, defaults);
    return defaults;
  }
  try {
    const savedPrices = JSON.parse(stored);
    if (!savedPrices || typeof savedPrices !== 'object' || Array.isArray(savedPrices)) {
      throw new Error('Expected saved service prices to be an object.');
    }
    return Object.fromEntries(SERVICE_CATALOG.map(({ label }) => [
      label,
      Object.prototype.hasOwnProperty.call(savedPrices, label)
        ? savedPrices[label]
        : DEFAULT_SERVICE_PRICES[label],
    ]));
  } catch (error) {
    throw new Error('Saved service prices could not be read.', { cause: error });
  }
}

export async function saveServicePrices(prices) {
  for (const { label } of SERVICE_CATALOG) {
    const price = prices[label];
    if (!price) throw new Error(`Missing service prices for ${label}.`);
    if (price.min === null && price.max === null) continue;
    if (!Number.isFinite(price.min) || !Number.isFinite(price.max) || price.min <= 0 || price.max < price.min) {
      throw new Error(`Enter a valid minimum and maximum price for ${label}, or clear both fields.`);
    }
  }
  await save(SERVICE_PRICES_KEY, prices);
}

export async function getAssistantState() {
  return getOrSeed(ASSISTANT_KEY, {
    draft: {},
    messages: [{
      id: 'welcome',
      from: 'assistant',
      text: 'Hi, I’m your local dispatch assistant. I can capture a service request, qualify the job, and add it to your lead board. What does the customer need help with?',
      createdAt: new Date().toISOString(),
    }],
  });
}

export async function saveAssistantState(state) {
  await save(ASSISTANT_KEY, state);
}
