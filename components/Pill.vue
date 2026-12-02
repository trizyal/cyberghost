<script setup lang="ts">
export type PillVariant =
  | "tint-framed" // accent background with border
  | "tint" // accent background without border
  | "framed" // no background, accent border

const props = withDefaults(
  defineProps<{
    prefix: string
    value: string
    href?: string
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
    variant?: PillVariant
  }>(),
  {
    accent: "1",
    variant: "tint-framed",
  },
)
</script>

<template>
  <a
    :data-accent="String(props.accent)"
    :href="href || '#'"
    target="_blank"
    rel="noopener noreferrer"
    class="deck-link-pill px-5 py-3 font-mono text-sm break-all"
    :class="`deck-link-pill--${props.variant}`"
  >
    <span class="text-ink">{{ props.prefix }}</span>
    <span class="ml-1.5 text-accent">{{ props.value }}</span>
  </a>
</template>
