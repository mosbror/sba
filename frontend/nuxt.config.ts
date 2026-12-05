// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'color-scheme', content: 'light dark' }
      ],
      script: [
        {
          // Sätter sparat tema innan första ritningen så att sidan inte blinkar ljus i mörkt läge.
          innerHTML: "try{var t=localStorage.getItem('sba-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}",
          tagPosition: 'head'
        }
      ]
    }
  },
  experimental: {
    appManifest: false
  },
  vite: {
    server: {
      allowedHosts: ['sba-app.local']
    }
  },
  runtimeConfig: {
    apiInternalBase: process.env.NUXT_API_INTERNAL_BASE || 'http://localhost:8000/api',
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api'
    }
  },
  css: ['~/assets/css/app.css']
})
