<script setup lang="ts">
export type CardVariant =
  // left-bar
  | "accent" // slate-border slate-background left-bar
  | "tinted" // accent-border background left-bar
  | "ghost" // no-border no-background left-bar
  | "grad-bar" // no-border gradient-background left-bar
  | "highlight" // no-border background left-bar

  // box
  | "box" // accent-border background
  | "gradient" // accent-border gradient-background
  | "faq" // accent-border no-background
  | "default" // slate-border no-background
  | "surface" // slate-border slate-background

const props = withDefaults(
  defineProps<{
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
    variant?: CardVariant
    headingSize?: "sm" | "lg"
    label?: string
    title?: string
  }>(),
  {
    accent: "1",
    variant: "accent",
    headingSize: "sm",
  },
)
</script>

<template>
  <div
    :data-accent="String(props.accent)"
    class="deck-card"
    :class="`deck-card--${props.variant}`"
  >
    <div v-if="label" class="font-mono text-xs font-bold text-accent">
      {{ label }}
    </div>
    <h3
      v-if="title"
      class="mt-1 mb-2 font-bold"
      :class="
        props.headingSize === 'lg' ? 'text-lg text-ink' : 'text-sm text-accent'
      "
    >
      {{ title }}
    </h3>
    <div :class="{ 'mt-1': label && !title }">
      <slot />
    </div>
  </div>
</template>
