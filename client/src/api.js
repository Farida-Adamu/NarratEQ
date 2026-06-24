const BASE = '/api';

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export function searchQuery(query) {
  return request('/search', { method: 'POST', body: JSON.stringify({ query }) });
}

export function listReports() {
  return request('/reports');
}

export function getReport(id) {
  return request(`/reports/${id}`);
}

export function submitBriefRequest(form) {
  return request('/brief-requests', { method: 'POST', body: JSON.stringify(form) });
}
