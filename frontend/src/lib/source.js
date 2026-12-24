const KEY = 'mh-source';

/** Remembers how the visitor arrived, so a lead can be traced to a campaign. */
export function captureSource() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const utm = Object.fromEntries(
      [...new URLSearchParams(window.location.search)].filter(([key]) => key.startsWith('utm_')),
    );
    sessionStorage.setItem(KEY, JSON.stringify({ referrer: document.referrer, utm }));
  } catch {
    // Storage can be blocked. The form still works without this.
  }
}

export function getSource() {
  let saved = {};
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY)) ?? {};
  } catch {
    // As above.
  }
  return { page: window.location.pathname, ...saved };
}
