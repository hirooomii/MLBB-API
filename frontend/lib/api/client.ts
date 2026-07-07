const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? '';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function apiFetch<T>(
  path: string,
  options?: RequestInit & { next?: { revalidate?: number; tags?: string[] } }
): Promise<T> {
  const res = await fetch(`${BACKEND_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    let msg = text;
    try {
      const json = JSON.parse(text);
      msg = json.error ?? json.message ?? text;
    } catch { /* not JSON */ }
    throw new ApiError(res.status, msg);
  }
  return res.json();
}
