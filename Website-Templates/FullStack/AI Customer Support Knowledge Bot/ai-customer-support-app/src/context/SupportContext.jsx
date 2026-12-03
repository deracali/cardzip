import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createId,
  createLocalReply,
  initialSupportState,
  loadSupportState,
  saveSupportState,
} from '../lib/supportStore';

const SupportContext = createContext(null);

export function SupportProvider({ children }) {
  const [state, setState] = useState(initialSupportState);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    let active = true;
    loadSupportState()
      .then((saved) => {
        if (active) setState(saved);
      })
      .catch((error) => {
        if (active) setStorageError(error instanceof Error ? error.message : 'Saved demo data could not be loaded.');
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => { active = false; };
  }, []);

  const commit = useCallback(async (nextState) => {
    setState(nextState);
    try {
      await saveSupportState(nextState);
      setStorageError('');
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Changes could not be saved locally.');
    }
  }, []);

  const completeOnboarding = useCallback(async () => {
    await commit({ ...state, onboardingComplete: true });
  }, [commit, state]);

  const login = useCallback(async (email, password) => {
    const account = state.accounts.find((entry) => (
      entry.email.toLowerCase() === String(email).trim().toLowerCase() && entry.password === password
    ));
    if (!account) throw new Error('Email or password is incorrect. Try the demo account or create an account.');
    const user = { name: account.name, email: account.email, company: account.company, role: account.role };
    await commit({ ...state, user, onboardingComplete: true });
  }, [commit, state]);

  const register = useCallback(async ({ name, email, password, company }) => {
    const normalizedEmail = String(email).trim().toLowerCase();
    if (state.accounts.some((account) => account.email.toLowerCase() === normalizedEmail)) {
      throw new Error('An account already exists for this email.');
    }
    const account = { name: String(name).trim(), email: normalizedEmail, password, company: String(company).trim(), role: 'Workspace owner' };
    await commit({
      ...state,
      accounts: [...state.accounts, account],
      user: { name: account.name, email: account.email, company: account.company, role: account.role },
      onboardingComplete: true,
    });
  }, [commit, state]);

  const logout = useCallback(async () => {
    await commit({ ...state, user: null });
  }, [commit, state]);

  const updateProfile = useCallback(async (changes) => {
    const user = { ...state.user, ...changes };
    const accounts = state.accounts.map((account) => (
      account.email === state.user?.email
        ? { ...account, name: user.name, company: user.company }
        : account
    ));
    await commit({ ...state, user, accounts });
  }, [commit, state]);

  const updatePreferences = useCallback(async (changes) => {
    await commit({ ...state, preferences: { ...state.preferences, ...changes } });
  }, [commit, state]);

  const generateDraft = useCallback(async (question) => {
    const reply = createLocalReply(question, state.articles);
    await commit({ ...state, generationCount: state.generationCount + 1 });
    return reply;
  }, [commit, state]);

  const addTicketReply = useCallback(async (ticketId, text, sender = 'Alex Morgan', role = 'agent') => {
    const tickets = state.tickets.map((ticket) => {
      if (ticket.id !== ticketId) return ticket;
      const message = {
        id: createId('msg'),
        sender,
        role,
        time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        text,
      };
      return {
        ...ticket,
        messages: [...ticket.messages, message],
        preview: text,
        status: role === 'agent' ? 'Resolved' : 'Needs review',
        time: 'Just now',
      };
    });
    await commit({ ...state, tickets });
  }, [commit, state]);

  const setTicketStatus = useCallback(async (ticketId, status) => {
    await commit({
      ...state,
      tickets: state.tickets.map((ticket) => ticket.id === ticketId ? { ...ticket, status } : ticket),
    });
  }, [commit, state]);

  const addArticle = useCallback(async ({ title, category, body }) => {
    const article = { id: createId('article'), title: title.trim(), category: category.trim() || 'General', body: body.trim(), updatedAt: new Date().toISOString().slice(0, 10) };
    await commit({ ...state, articles: [article, ...state.articles] });
    return article;
  }, [commit, state]);

  const updateArticle = useCallback(async (articleId, changes) => {
    await commit({
      ...state,
      articles: state.articles.map((article) => article.id === articleId
        ? { ...article, ...changes, updatedAt: new Date().toISOString().slice(0, 10) }
        : article),
    });
  }, [commit, state]);

  const removeArticle = useCallback(async (articleId) => {
    await commit({ ...state, articles: state.articles.filter((article) => article.id !== articleId) });
  }, [commit, state]);

  const value = useMemo(() => ({
    ...state,
    ready,
    storageError,
    completeOnboarding,
    login,
    register,
    logout,
    updateProfile,
    updatePreferences,
    generateDraft,
    addTicketReply,
    setTicketStatus,
    addArticle,
    updateArticle,
    removeArticle,
  }), [
    state, ready, storageError, completeOnboarding, login, register, logout,
    updateProfile, updatePreferences, generateDraft, addTicketReply, setTicketStatus,
    addArticle, updateArticle, removeArticle,
  ]);

  return <SupportContext.Provider value={value}>{children}</SupportContext.Provider>;
}

export function useSupport() {
  const context = useContext(SupportContext);
  if (!context) throw new Error('useSupport must be used inside SupportProvider.');
  return context;
}
