const API_URL = process.env.EXPO_PUBLIC_API_URL?.trim();
const TOKEN = process.env.EXPO_PUBLIC_API_KEY?.trim();
const VERSION = 1;
// const CACHE_KEY = '@myapp/cache';
// const EXPIERS_IN = 1000 * 60 * 60 * 24 * 12; // 12 days

function getUrl(endpoint: string) {
  if (!API_URL) {
    throw new Error('EXPO_PUBLIC_API_URL is not configured for this build.');
  }

  if (!TOKEN) {
    throw new Error('EXPO_PUBLIC_API_KEY is not configured for this build.');
  }

  return `${API_URL.replace(/\/+$/, '')}/api/v${VERSION}/${endpoint}`;
}

async function getResponse<T>(url: string, init: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    throw new Error(
      `API request failed with ${res.status} ${res.statusText}: ${url}`,
    );
  }

  return res.json() as Promise<T>;
}

async function get<T>(endpoint: string, cache: false): Promise<T> {
  const url = getUrl(endpoint);

  const data = await getResponse<T>(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    },
  });

  return data;
}

const api = { get };
export default api;
