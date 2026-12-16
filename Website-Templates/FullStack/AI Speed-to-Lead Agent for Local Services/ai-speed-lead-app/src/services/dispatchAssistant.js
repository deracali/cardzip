import { DEFAULT_SERVICE_PRICES, findServiceLabel } from './servicePricing';

const findService = (text) => findServiceLabel(text);

const extractPhone = (text) => {
  const match = text.match(/(?:\+?\d[\d\s().-]{7,}\d)/);
  return match ? match[0].trim() : '';
};

const extractName = (text) => {
  const match = text.match(/(?:my name is|i am|i'm|this is)\s+([a-z][a-z'-]*(?:\s+[a-z][a-z'-]*)?)/i);
  return match ? match[1].replace(/\b\w/g, (letter) => letter.toUpperCase()) : '';
};

const extractAfterPrompt = (text) => text.trim().replace(/[.!?]+$/, '').slice(0, 120);

const getSmallTalkReply = (text, draft) => {
  const normalized = text.trim().toLowerCase().replace(/[!?.,]+$/g, '');
  const isGreeting = /^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(normalized);
  const asksAboutAssistant = /\b(what do you want|what can you do|what can i ask|who are you|how does this work|what is your name)\b/.test(normalized);
  const isThanks = /^(thanks|thank you|thx)\b/.test(normalized);
  const isHowAreYou = /^(how are you|how is it going|how's it going)\b/.test(normalized);

  if (isGreeting && asksAboutAssistant) {
    return 'Hi! I help capture and qualify service leads. I’ll ask for the job, customer name, phone, location, and preferred visit time, then save the completed lead. What service does the customer need?';
  }
  if (isThanks) {
    return 'You’re welcome! Tell me about a customer request whenever you’re ready.';
  }
  if (isHowAreYou) {
    return 'I’m ready to help. I can collect the details of a service request and save it as a lead. What does the customer need?';
  }
  if (asksAboutAssistant) {
    return 'I help capture and qualify service leads. I’ll ask for the job, customer name, phone, location, and preferred visit time, then save the completed lead. What service does the customer need?';
  }
  if (isGreeting) {
    return 'Hi! I can help capture a customer’s service request and add the qualified lead to your board. What does the customer need help with?';
  }
  return null;
};

const formatEstimate = (price) => {
  if (!price || !Number.isFinite(price.min) || !Number.isFinite(price.max) || price.min <= 0 || price.max < price.min) return '';
  return price.min === price.max
    ? `₦${price.min.toLocaleString('en-NG')}`
    : `₦${price.min.toLocaleString('en-NG')}–₦${price.max.toLocaleString('en-NG')}`;
};

export function processDispatchMessage(message, currentDraft = {}, servicePrices = DEFAULT_SERVICE_PRICES) {
  const text = message.trim();
  const normalized = text.toLowerCase();
  const draft = { ...currentDraft };

  const service = findService(normalized);
  const phone = extractPhone(text);
  const name = extractName(text);
  const smallTalkReply = !service && !phone && !name ? getSmallTalkReply(text, draft) : null;
  if (smallTalkReply) return { draft, reply: smallTalkReply };

  if (service) draft.service = service;
  if (!draft.summary && service && text.length > 12) draft.summary = text.slice(0, 280);

  if (draft.pendingField === 'phone' && !phone) {
    return { draft, reply: 'Please enter a valid phone number with at least 9 digits so the customer can be reached.' };
  }
  if (phone) draft.phone = phone;

  if (name) draft.name = name;

  if (draft.pendingField === 'name' && !draft.name) draft.name = extractAfterPrompt(text);
  if (draft.pendingField === 'location' && !draft.location) draft.location = extractAfterPrompt(text);
  if (draft.pendingField === 'appointment' && !draft.preferredTime) draft.preferredTime = extractAfterPrompt(text);

  const isEmergency = /\b(emergency|urgent|burst|flood|sparking|sparks|smoke|gas leak|no heat|no cooling|water gushing)\b/i.test(text);
  if (isEmergency) draft.priority = 'urgent';

  if (!draft.service) {
    draft.pendingField = 'service';
    return { draft, reply: 'What kind of job is it, and what is happening? For example, an AC not cooling or an urgent pipe leak.' };
  }
  if (!draft.name) {
    draft.pendingField = 'name';
    return { draft, reply: 'Got it. What is the customer’s name?' };
  }
  if (!draft.phone) {
    draft.pendingField = 'phone';
    return { draft, reply: `What is the best phone number to reach ${draft.name} on?` };
  }
  if (!draft.location) {
    draft.pendingField = 'location';
    return { draft, reply: 'What area or address should the technician visit?' };
  }
  if (!draft.preferredTime) {
    draft.pendingField = 'appointment';
    return { draft, reply: 'When would the customer prefer a visit? You can give a date and time or say “as soon as possible”.' };
  }

  const servicePrice = servicePrices[draft.service];
  const estimate = formatEstimate(servicePrice);
  if (estimate) {
    draft.estimatedPriceMin = servicePrice.min;
    draft.estimatedPriceMax = servicePrice.max;
  } else {
    delete draft.estimatedPriceMin;
    delete draft.estimatedPriceMax;
  }

  if (draft.pendingField !== 'confirm') {
    draft.pendingField = 'confirm';
    return {
      draft,
      reply: `Here’s the request: ${draft.service} for ${draft.name}, ${draft.phone}, at ${draft.location}. Preferred visit: ${draft.preferredTime}.${draft.priority === 'urgent' ? ' I’ve marked it urgent.' : ''} ${estimate ? `Demo estimate: ${estimate} (confirm the final price after inspection).` : 'No price is configured for this service yet; a quote will be needed.'} Reply “confirm” to add it to your lead board.`,
    };
  }

  if (/\b(confirm|yes|create|add it|book it)\b/i.test(text)) {
    const lead = {
      name: draft.name,
      phone: draft.phone,
      service: draft.service,
      summary: draft.summary || `${draft.service} requested by ${draft.name}.`,
      location: draft.location,
      channel: 'AI Assistant',
      status: 'new',
      appointmentAt: draft.preferredTime,
      priority: draft.priority || 'normal',
      estimatedPriceMin: draft.estimatedPriceMin,
      estimatedPriceMax: draft.estimatedPriceMax,
    };
    return {
      draft: {},
      lead,
      reply: `Done — ${draft.name}’s ${draft.service.toLowerCase()} request has been added to the lead board.`,
    };
  }

  draft.pendingField = 'confirm';
  return { draft, reply: 'Reply “confirm” to save this request, or tell me what you would like to change.' };
}
