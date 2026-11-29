const API_BASE = (import.meta as any).env?.VITE_API_BASE || '';
if (API_BASE) {
  const orig = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    if (typeof input === 'string' && input.startsWith('/api/')) {
      input = API_BASE.replace(/\/$/, '') + input;
    }
    return orig(input, init);
  };
}
