<script setup lang="ts">
const props = withDefaults(defineProps<{
  name: 'check' | 'flag' | 'minus' | 'home' | 'list' | 'plus' | 'chevron-left' | 'user'
  size?: number
}>(), { size: 22 })

const paths: Record<string, string> = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  flag: 'M6 21V4M6 5h11l-2 4 2 4H6',
  minus: 'M6 12h12',
  home: 'M4 11l8-7 8 7M6 10v10h12V10',
  list: 'M9 4h6v3H9zM9 12h6M9 16h6',
  plus: 'M12 5v14M5 12h14',
  'chevron-left': 'M15 18l-6-6 6-6',
  user: 'M4 20c1-4 4-6 8-6s7 2 8 6'
}
</script>

<template>
  <svg
    :width="props.size"
    :height="props.size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect v-if="props.name === 'list'" x="6" y="4" width="12" height="17" rx="2" />
    <circle v-if="props.name === 'user'" cx="12" cy="8" r="4" />
    <path :d="paths[props.name]" />
  </svg>
</template>
