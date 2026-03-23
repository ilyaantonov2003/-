const BASE = 'http://localhost:3001/api'

function getToken(): string | null {
  return localStorage.getItem('token')
}

export function setToken(token: string) {
  localStorage.setItem('token', token)
}

export function clearToken() {
  localStorage.removeItem('token')
}

export function isAuthenticated(): boolean {
  return !!getToken()
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (res.status === 401) {
    clearToken()
    window.location.reload()
    throw new Error('Unauthorized')
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error((body as any).error || `HTTP ${res.status}`)
  }

  return res.json()
}

export const api = {
  login: (login: string, password: string) =>
    request<{ token: string; user: { id: number; name: string } }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ login, password }),
    }),

  getScreenings: () =>
    request<any[]>('/screenings'),

  getScreening: (id: number) =>
    request<any>(`/screenings/${id}`),

  createScreening: (data: Record<string, any> = {}) =>
    request<{ id: number }>('/screenings', {
      method: 'POST',
      body: JSON.stringify({ data }),
    }),

  updateScreening: (id: number, payload: Record<string, any>) =>
    request<{ ok: boolean }>(`/screenings/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
}
