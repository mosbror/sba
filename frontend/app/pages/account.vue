<script setup lang="ts">
useHead({ title: 'Konto' })

const { user, logout } = useAuth()
const { theme, load, setTheme } = useTheme()
const isLoggingOut = ref(false)

const choices = [
  { value: 'auto', label: 'Auto' },
  { value: 'light', label: 'Ljust' },
  { value: 'dark', label: 'Mörkt' }
] as const

onMounted(load)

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
  <main class="page-shell">
    <AppNavigation />

    <section class="content-card">
      <p class="eyebrow">Konto</p>
      <h1>{{ user?.name || user?.username || 'Konto' }}</h1>

      <h2>Utseende</h2>
      <div class="theme-switch" role="group" aria-label="Utseende">
        <button
          v-for="choice in choices"
          :key="choice.value"
          type="button"
          :aria-pressed="theme === choice.value"
          @click="setTheme(choice.value)"
        >
          {{ choice.label }}
        </button>
      </div>
      <p class="helper-text">Auto följer enhetens inställning för ljust eller mörkt läge.</p>

      <div class="actions">
        <button type="button" class="secondary" :disabled="isLoggingOut" @click="handleLogout">
          {{ isLoggingOut ? 'Loggar ut…' : 'Logga ut' }}
        </button>
      </div>
    </section>
  </main>
</template>
