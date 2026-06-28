const API_BASE = import.meta.env.VITE_API_URL || 'https://my-apia.bonto.run/';

export async function sendContactMessage(payload) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    const err = new Error(data.message || 'Failed to send message');
    err.fieldErrors = data.errors || [];
    throw err;
  }

  return data;
}
