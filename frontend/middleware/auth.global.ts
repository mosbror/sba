export default defineNuxtRouteMiddleware(async (to) => {
  const { user, ready, refresh, clearAuth } = useAuth()
  const isPublicPage = to.meta.public === true || to.path === '/login'

  if (import.meta.server || !ready.value) {
    try {
      await refresh()
    } catch (error: any) {
      if (error?.statusCode === 401) {
        clearAuth()
      } else if (!isPublicPage) {
        throw error
      }
    }
  }

  if (!user.value && !isPublicPage) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  if (user.value && to.path === '/login') {
    return navigateTo('/')
  }
})
