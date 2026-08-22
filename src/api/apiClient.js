const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

function getCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

async function rawRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = {
    'Content-Type': 'application/json',
    'X-Timezone': Intl.DateTimeFormat().resolvedOptions().timeZone,
    ...options.headers,
  };

  if (method !== 'GET' && method !== 'HEAD') {
    const csrfToken = getCookie('XSRF-TOKEN');
    if (csrfToken) {
      headers['X-XSRF-TOKEN'] = csrfToken;
    }
  }

  return fetch(`${BASE_URL}${path}`, {
    ...options,
    method,
    credentials: 'include',
    headers,
  });
}

let refreshPromise = null;

function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = rawRequest('/auth/refresh', { method: 'POST' }).finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

async function request(path, options = {}) {
  let response = await rawRequest(path, options);

  if (response.status === 401 && path !== '/auth/login' && path !== '/auth/refresh') {
    const refreshResponse = await refreshSession();
    if (refreshResponse.ok) {
      response = await rawRequest(path, options);
    }
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export default { request };
