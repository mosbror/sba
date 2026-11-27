function isMutationMethod(method: string): boolean {
  return !['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase())
}

async function ensureCsrfCookie(baseUrl: string): Promise<void> {
  await $fetch.raw(`${baseUrl}/csrf-cookie`, {
    credentials: 'include',
    headers: {
      accept: 'application/json',
      'x-requested-with': 'XMLHttpRequest'
    }
  })
}

export async function useApiFetch<T>(path: string, options: any = {}): Promise<T> {
  const config = useRuntimeConfig()
  const method = String(options.method ?? 'GET').toUpperCase()
  const baseUrl = config.public.apiBase
  const headers = new Headers(options.headers ?? {})

  headers.set('accept', 'application/json')
  headers.set('x-requested-with', 'XMLHttpRequest')

  if (isMutationMethod(method)) {
    await ensureCsrfCookie(baseUrl)

    const csrfToken = useCookie<string | null>('XSRF-TOKEN').value

    if (csrfToken) {
      headers.set('x-xsrf-token', decodeURIComponent(csrfToken))
    }
  }

  return await $fetch<T>(`${baseUrl}${path}`, {
    ...options,
    method,
    headers,
    credentials: 'include'
  })
}
