import { useApiFetch } from './useApiFetch'

type AuthUser = {
  id: number
  username: string
  name: string | null
}

type AuthPayload = {
  user: AuthUser
}

export function useAuth() {
  const user = useState<AuthUser | null>('auth-user', () => null)
  const ready = useState<boolean>('auth-ready', () => false)

  async function refresh(): Promise<AuthUser | null> {
    try {
      const response = await useApiFetch<AuthPayload>('/me')
      user.value = response.user
    } catch (error: any) {
      if (error?.statusCode === 401) {
        user.value = null
      } else {
        throw error
      }
    } finally {
      ready.value = true
    }

    return user.value
  }

  async function login(username: string, password: string): Promise<AuthUser> {
    const response = await useApiFetch<AuthPayload>('/login', {
      method: 'POST',
      body: { username, password }
    })

    user.value = response.user
    ready.value = true

    return response.user
  }

  async function logout(): Promise<void> {
    try {
      await useApiFetch('/logout', { method: 'POST' })
    } catch (error: any) {
      if (error?.statusCode !== 401) {
        throw error
      }
    }

    user.value = null
    ready.value = true
  }

  function clearAuth(): void {
    user.value = null
    ready.value = true
  }

  return {
    user,
    ready,
    isAuthenticated: computed(() => Boolean(user.value)),
    refresh,
    login,
    logout,
    clearAuth
  }
}
