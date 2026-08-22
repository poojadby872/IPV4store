const API_TOKEN = import.meta.env.VITE_IPINFO_TOKEN;
const BASE_URL = 'https://api.ipinfo.io/lite';

export async function lookupIP(ip) {
  const url = `${BASE_URL}/${encodeURIComponent(ip)}?token=${API_TOKEN}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function lookupBatch(ips) {
  const url = `https://api.ipinfo.io/batch/lite?token=${API_TOKEN}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ips),
  });
  if (!res.ok) {
    throw new Error(`Batch API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}
