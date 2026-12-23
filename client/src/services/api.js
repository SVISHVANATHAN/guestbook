const API_URL = import.meta.env.VITE_API_URL || '';

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'The request could not be completed.');
  }

  return data;
}

export function getMessages(page = 1, limit = 10) {
  return request(`/api/messages?page=${page}&limit=${limit}`);
}

export function createMessage(values) {
  return request('/api/messages', {
    method: 'POST',
    body: JSON.stringify(values)
  });
}
