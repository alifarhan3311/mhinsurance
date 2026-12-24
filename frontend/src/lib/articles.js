const WORDS_PER_MINUTE = 220;

export const readingMinutes = (body = '') =>
  Math.max(1, Math.round(body.split(/\s+/).length / WORDS_PER_MINUTE));

export const formatDate = (value) =>
  new Intl.DateTimeFormat('en-CA', { dateStyle: 'long', timeZone: 'America/Toronto' }).format(
    new Date(value),
  );
