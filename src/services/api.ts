import { AnalysisResult, DashboardStats, AdminStats, EducationArticle, ScanItem, TestSuiteReport, User } from '../types';

const API_BASE = '/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('scamshield_token');
  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
}

export async function registerUser(name: string, email: string, password: string, role: string = 'user'): Promise<{ user: User; token: string }> {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Registration failed');
  return { user: json.user, token: json.token };
}

export async function loginUser(email: string, password: string): Promise<{ user: User; token: string }> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Login failed');
  return { user: json.user, token: json.token };
}

export async function getCurrentUser(): Promise<User | null> {
  const token = localStorage.getItem('scamshield_token');
  if (!token) return null;

  try {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.user;
  } catch {
    return null;
  }
}

export async function analyzeTextApi(text: string, type: string, saveToHistory = true): Promise<AnalysisResult> {
  const res = await fetch(`${API_BASE}/analyze/text`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify({ text, type, saveToHistory }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Text analysis failed');
  return json.data;
}

export async function analyzeUrlApi(url: string, saveToHistory = true): Promise<AnalysisResult> {
  const res = await fetch(`${API_BASE}/analyze/url`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify({ url, saveToHistory }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'URL analysis failed');
  return json.data;
}

export async function analyzeImageApi(image: string, mimeType = 'image/png', saveToHistory = true): Promise<AnalysisResult> {
  const res = await fetch(`${API_BASE}/analyze/image`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify({ image, mimeType, saveToHistory }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Screenshot analysis failed');
  return json.data;
}

export async function getScansApi(): Promise<ScanItem[]> {
  const res = await fetch(`${API_BASE}/scans`, {
    headers: { ...getAuthHeader() },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch scan history');
  return json.data || [];
}

export async function getScanByIdApi(id: string): Promise<ScanItem> {
  const res = await fetch(`${API_BASE}/scans/${id}`, {
    headers: { ...getAuthHeader() },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load scan');
  return json.data;
}

export async function deleteScanApi(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/scans/${id}`, {
    method: 'DELETE',
    headers: { ...getAuthHeader() },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete scan');
}

export async function getDashboardStatsApi(): Promise<DashboardStats> {
  const res = await fetch(`${API_BASE}/dashboard/stats`, {
    headers: { ...getAuthHeader() },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load dashboard statistics');
  return json.data;
}

export async function getAdminStatsApi(): Promise<AdminStats> {
  const res = await fetch(`${API_BASE}/admin/stats`, {
    headers: { ...getAuthHeader() },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load admin statistics');
  return json.data;
}

export async function getEducationArticlesApi(): Promise<EducationArticle[]> {
  const res = await fetch(`${API_BASE}/education`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load education modules');
  return json.data || [];
}

export async function getEducationArticleBySlugApi(slug: string): Promise<EducationArticle> {
  const res = await fetch(`${API_BASE}/education/${slug}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load article');
  return json.data;
}

export async function runTestSuiteApi(): Promise<TestSuiteReport> {
  const res = await fetch(`${API_BASE}/tests/run`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to run test suite');
  return json.data;
}
