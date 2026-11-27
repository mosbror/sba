<script setup lang="ts">
const props = defineProps<{
  backTo?: string
  backLabel?: string
}>()

const { user, logout } = useAuth()
const isLoggingOut = ref(false)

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
  <nav class="top-nav top-nav-bar">
    <div class="top-nav-links">
      <NuxtLink v-if="props.backTo" :to="props.backTo">{{ props.backLabel || 'Tillbaka' }}</NuxtLink>
      <NuxtLink to="/">Översikt</NuxtLink>
      <NuxtLink to="/inspections">Tidigare kontroller</NuxtLink>
      <NuxtLink to="/inspections/new">Ny kontroll</NuxtLink>
    </div>

    <div class="top-nav-account">
      <span v-if="user" class="user-chip">{{ user.name || user.username }}</span>
      <button type="button" class="button-link secondary nav-logout" :disabled="isLoggingOut" @click="handleLogout">
        {{ isLoggingOut ? 'Loggar ut…' : 'Logga ut' }}
      </button>
    </div>
  </nav>
</template>
