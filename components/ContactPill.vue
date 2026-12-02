<script setup lang="ts">
withDefaults(
  defineProps<{
    prefix: string
    value: string
    href?: string
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
  }>(),
  {
    accent: "1",
  },
)
</script>

<template>
  <a
    :data-accent="String(accent)"
    :href="href || '#'"
    target="_blank"
    rel="noopener noreferrer"
    class="contact-pill px-5 py-3 font-mono text-sm break-all"
  >
    <span class="text-ink">{{ prefix }}</span>
    <span class="ml-1.5 text-accent">{{ value }}</span>
  </a>
</template>
