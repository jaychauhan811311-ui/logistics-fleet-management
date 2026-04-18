const normalizeApiBase = (value) => value.replace(/\/$/, '')

const resolveApiBase = () => {
  const configuredBase = import.meta.env.VITE_API_BASE_URL?.trim()
  if (configuredBase) {
    return normalizeApiBase(configuredBase)
  }

  if (typeof window === 'undefined') {
    return 'http://localhost:3101/api'
  }

  const { protocol, hostname, port } = window.location
  const isLocalHost = ['localhost', '127.0.0.1', '0.0.0.0'].includes(hostname)

  if (protocol === 'file:') {
    return 'http://localhost:3101/api'
  }

  if (isLocalHost && port !== '3101') {
    return `http://${hostname}:3101/api`
  }

  return '/api'
}

const API_BASE = resolveApiBase()

const buildQueryString = (params = {}) => {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value == null || value === '' || value === 'all') {
      return
    }
    searchParams.set(key, Array.isArray(value) ? value.join(',') : value)
  })

  const query = searchParams.toString()
  return query ? `?${query}` : ''
}

const parseResponse = async (response) => {
  if (response.status === 204) {
    return null
  }

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => ({}))
    : {}

  if (!response.ok) {
    const fallbackMessage =
      response.status === 404 && !contentType.includes('application/json')
        ? 'Backend API not found. Start the backend server on http://localhost:3101.'
        : 'Request failed'

    throw new Error(data.message || fallbackMessage)
  }

  return data
}

export const apiRequest = async (path, options = {}) => {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    })

    return parseResponse(response)
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Unable to connect to the backend server. Run `npm run dev` or `npm run server`.')
    }

    throw error
  }
}

export const authApi = {
  login: (payload) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}

export const dataApi = {
  bootstrap: () => apiRequest('/bootstrap'),
  getCollection: (resource, params = {}) => apiRequest(`/${resource}${buildQueryString(params)}`),
  exportCollectionUrl: (resource, params = {}) => `${API_BASE}/${resource}/export${buildQueryString(params)}`,
  addVehicle: (payload) =>
    apiRequest('/vehicles', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  addDriver: (payload) =>
    apiRequest('/drivers', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  addShipment: (payload) =>
    apiRequest('/shipments', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  addRoute: (payload) =>
    apiRequest('/routes', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  addMaintenanceRecord: (payload) =>
    apiRequest('/maintenance', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateVehicle: (id, payload) =>
    apiRequest(`/vehicles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteVehicle: (id) =>
    apiRequest(`/vehicles/${id}`, {
      method: 'DELETE',
    }),
  updateDriver: (id, payload) =>
    apiRequest(`/drivers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteDriver: (id) =>
    apiRequest(`/drivers/${id}`, {
      method: 'DELETE',
    }),
  updateShipment: (id, payload) =>
    apiRequest(`/shipments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteShipment: (id) =>
    apiRequest(`/shipments/${id}`, {
      method: 'DELETE',
    }),
  updateRoute: (id, payload) =>
    apiRequest(`/routes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteRoute: (id) =>
    apiRequest(`/routes/${id}`, {
      method: 'DELETE',
    }),
  updateMaintenanceRecord: (id, payload) =>
    apiRequest(`/maintenance/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteMaintenanceRecord: (id) =>
    apiRequest(`/maintenance/${id}`, {
      method: 'DELETE',
    }),
  updateProfile: (payload) =>
    apiRequest('/settings/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  updateNotifications: (payload) =>
    apiRequest('/settings/notifications', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
}
