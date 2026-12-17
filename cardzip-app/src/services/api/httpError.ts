export const connectionReason = (error: unknown, fallback = 'The connection was interrupted.') => {
  if (error instanceof Error && error.message.trim()) {
    return error.message
      .trim()
      .replace(/https?:\/\/[^\s]+/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim() || fallback;
  }
  return fallback;
};

export const responseReason = (body: unknown, response: Response) => {
  if (body && typeof body === 'object') {
    const record = body as Record<string, unknown>;
    for (const key of ['message', 'error']) {
      const value = record[key];
      if (typeof value === 'string' && value.trim()) return value.trim();
    }
  }
  if (response.statusText?.trim()) return `${response.statusText.trim()} (${response.status})`;
  return `The server returned ${response.status}.`;
};
