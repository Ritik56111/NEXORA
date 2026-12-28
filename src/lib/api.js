const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function api(path, options = {}) {
  const token = localStorage.getItem('nexora_token');
  let response;
  try {
    response = await fetch(`${API_BASE}/api${path.startsWith('/') ? path : `/${path}`}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('NEXORA server is unreachable. Please try again in a moment.');
  }
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json().catch(() => ({})) : {};
  if (response.status === 401 && token && !path.startsWith('/auth/')) {
    localStorage.removeItem('nexora_token');
    localStorage.removeItem('nexora_user');
    window.location.assign('/login');
    throw new Error('Your session expired. Please log in again.');
  }
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status}).`);
  return data;
}
