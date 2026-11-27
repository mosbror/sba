<script setup lang="ts">
definePageMeta({ public: true })

useHead({ title: 'Logga in' })

const route = useRoute()
const { login } = useAuth()

const username = ref('')
const password = ref('')
const isSubmitting = ref(false)
const errorMessage = ref('')

async function submit(): Promise<void> {
  if (isSubmitting.value) {
    return
  }

  errorMessage.value = ''
  isSubmitting.value = true

  try {
    await login(username.value.trim(), password.value)

    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.length > 0
      ? route.query.redirect
      : '/'

    await navigateTo(redirect)
  } catch (error: any) {
    errorMessage.value = error?.data?.message || 'Kunde inte logga in. Försök igen.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="auth-shell">
    <section class="auth-card">
      <p class="eyebrow">BRF VIGELSJÖHÖJDEN</p>
      <h1>Logga in</h1>
      <p>Logga in för att öppna brandskyddskontrollerna.</p>

      <form class="form-stack" @submit.prevent="submit">
        <label>
          Användarnamn
          <input v-model="username" type="text" autocomplete="username" aria-label="Användarnamn">
        </label>

        <label>
          Lösenord
          <input v-model="password" type="password" autocomplete="current-password" aria-label="Lösenord">
        </label>

        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

        <button type="submit" class="button-link primary-action" :disabled="isSubmitting || username.trim().length === 0 || password.length === 0">
          {{ isSubmitting ? 'Loggar in…' : 'Logga in' }}
        </button>
      </form>
    </section>
  </main>
</template>
