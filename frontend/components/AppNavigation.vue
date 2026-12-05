<script setup lang="ts">
const props = defineProps<{
  backTo?: string
  backLabel?: string
}>()

const route = useRoute()
const { user, logout } = useAuth()
const isLoggingOut = ref(false)

const activeTab = computed(() => {
  if (route.path === '/') return 'home'
  if (route.path.startsWith('/inspections/new')) return 'new'
  if (route.path.startsWith('/inspections')) return 'list'
  if (route.path === '/account') return 'account'
  return ''
})

const tabs = [
  { key: 'home', to: '/', label: 'Översikt', icon: 'home' },
  { key: 'list', to: '/inspections', label: 'Kontroller', icon: 'list' },
  { key: 'new', to: '/inspections/new', label: 'Ny kontroll', icon: 'plus' },
  { key: 'account', to: '/account', label: 'Konto', icon: 'user' }
] as const

async function handleLogout(): Promise<void> {
  if (isLoggingOut.value) {
    return
  }

  isLoggingOut.value = true

  try {
    await logout()
    await navigateTo('/login')
  } finally {
    isLoggingOut.value = false
  }
}
</script>

<template>
  <nav class="top-nav top-nav-bar" aria-label="Huvudmeny">
    <div class="top-nav-links">
      <NuxtLink v-if="props.backTo" :to="props.backTo">{{ props.backLabel || 'Tillbaka' }}</NuxtLink>
      <NuxtLink to="/">Översikt</NuxtLink>
      <NuxtLink to="/inspections">Tidigare kontroller</NuxtLink>
      <NuxtLink to="/inspections/new">Ny kontroll</NuxtLink>
      <NuxtLink to="/account">Konto</NuxtLink>
    </div>

    <div class="top-nav-account">
      <span v-if="user" class="user-chip">{{ user.name || user.username }}</span>
      <button type="button" class="button-link secondary nav-logout" :disabled="isLoggingOut" @click="handleLogout">
        {{ isLoggingOut ? 'Loggar ut…' : 'Logga ut' }}
      </button>
    </div>
  </nav>

  <nav class="tab-bar" aria-label="Huvudmeny">
    <NuxtLink
      v-for="tab in tabs"
      :key="tab.key"
      :to="tab.to"
      class="tab-link"
      :class="{ active: activeTab === tab.key }"
      :aria-current="activeTab === tab.key ? 'page' : undefined"
    >
      <span class="tab-pill"><AppIcon :name="tab.icon" :size="24" /></span>
      <span>{{ tab.label }}</span>
    </NuxtLink>
  </nav>
</template>
