export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const path = event.context.params?.path || ''
  const method = getMethod(event)
  const query = getQuery(event)
  const body = method === 'GET' || method === 'HEAD' ? undefined : await readRawBody(event)
  const requestHeaders = getRequestHeaders(event)
  const url = new URL(`${config.apiInternalBase}/${path}`)

  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        url.searchParams.append(key, String(item))
      }

      continue
    }

    if (value !== undefined) {
      url.searchParams.append(key, String(value))
    }
  }

  const headers = new Headers({
    accept: requestHeaders.accept || 'application/json',
    'x-requested-with': 'XMLHttpRequest'
  })

  if (requestHeaders.cookie) {
    headers.set('cookie', requestHeaders.cookie)
  }

  if (requestHeaders['content-type']) {
    headers.set('content-type', requestHeaders['content-type'])
  }

  if (requestHeaders['x-xsrf-token']) {
    headers.set('x-xsrf-token', requestHeaders['x-xsrf-token'])
  }

  try {
    const response = await fetch(url, {
      method,
      body,
      headers
    })

    setResponseStatus(event, response.status, response.statusText)

    for (const cookie of response.headers.getSetCookie?.() || []) {
      appendResponseHeader(event, 'set-cookie', cookie)
    }

    for (const headerName of ['cache-control', 'content-disposition', 'content-length', 'content-type']) {
      const headerValue = response.headers.get(headerName)

      if (headerValue) {
        setResponseHeader(event, headerName, headerValue)
      }
    }

    if (response.status === 204) {
      return null
    }

    const contentType = response.headers.get('content-type') || ''

    if (contentType.includes('application/json')) {
      const payload = await response.text()

      return payload ? JSON.parse(payload) : null
    }

    return new Uint8Array(await response.arrayBuffer())
  } catch (error: any) {
    throw createError({
      statusCode: error?.statusCode || 500,
      statusMessage: error?.statusMessage || 'API request failed',
      data: error?.data
    })
  }
})
