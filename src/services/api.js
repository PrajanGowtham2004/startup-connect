const BASE_URL = import.meta.env.VITE_API_URL || '/api';

export async function request(endpoint, options = {}) {
  const token = localStorage.getItem('sc_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  if (response.status === 401) {
    // If unauthorized, clear token if stored
    if (token && !endpoint.includes('/auth/login') && !endpoint.includes('/auth/signup')) {
      localStorage.removeItem('sc_token');
    }
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.message || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data;
}

export const authApi = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  signup: (userData) => request('/auth/signup', { method: 'POST', body: userData }),
  getMe: () => request('/auth/me'),
  updateProfile: (updates) => request('/auth/profile', { method: 'PUT', body: updates }),
  getAllUsers: () => request('/auth/users'),
};

export const startupsApi = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/startups${query ? `?${query}` : ''}`);
  },
  getById: (id) => request(`/startups/${id}`),
  create: (data) => request('/startups', { method: 'POST', body: data }),
  update: (id, data) => request(`/startups/${id}`, { method: 'PUT', body: data }),
  delete: (id) => request(`/startups/${id}`, { method: 'DELETE' }),
  incrementViews: (id) => request(`/startups/${id}/view`, { method: 'POST' }),
  toggleBookmark: (id) => request(`/startups/${id}/bookmark`, { method: 'POST' }),
  getBookmarks: () => request('/startups/bookmarks'),
};

export const requestsApi = {
  getAll: () => request('/requests'),
  create: (data) => request('/requests', { method: 'POST', body: data }),
  updateStatus: (id, status) => request(`/requests/${id}`, { method: 'PATCH', body: { status } }),
};

export const messagesApi = {
  getAll: () => request('/messages'),
  send: (receiverId, text) => request('/messages', { method: 'POST', body: { receiverId, text } }),
};

export const notificationsApi = {
  getAll: () => request('/notifications'),
  markRead: (id) => request(`/notifications/${id}/read`, { method: 'PATCH' }),
  markAllRead: () => request('/notifications/read-all', { method: 'PATCH' }),
  delete: (id) => request(`/notifications/${id}`, { method: 'DELETE' }),
};
