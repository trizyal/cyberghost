<script setup lang="ts">
export type CardVariant =
  // unframed
  | "tint" // no-border accent-background
  | "grad" // no-border gradient-background
  | "surface" //

  // framed
  | "framed" // accent-border no-background
  | "framed-tint" // accent-border accent-background
  | "framed-grad" // accent-border gradient-background
  | "framed-surface" // accent-border theme-surface-background
  | "d-framed" // theme-subtle-border no-background
  | "d-framed-surface" // theme-subtle-border theme-surface-background

  // rail
  | "rail" // left-bar no-border no-background
  | "rail-framed" // left-bar accent-border no-background
  | "rail-tint" // left-bar no-border accent-background
  | "rail-framed-tint" // left-bar accent-border accent-background
  | "rail-grad" // left-bar no-border gradient-background
  | "rail-framed-grad" // left-bar no-border gradient-background
  | "rail-d-frame" // left-bar theme-subtle-border no-background
  | "rail-d-frame-surface" // left-bar theme-subtle-border theme-surface-background

  // top rail
  | "t-rail" // left-bar no-border no-background
  | "t-rail-framed" // left-bar accent-border no-background
  | "t-rail-tint" // left-bar no-border accent-background
  | "t-rail-framed-tint" // left-bar accent-border accent-background
  | "t-rail-grad" // left-bar no-border gradient-background
  | "t-rail-framed-grad" // left-bar no-border gradient-background
  | "t-rail-d-frame" // left-bar theme-subtle-border no-background
  | "t-rail-d-frame-surface" // left-bar theme-subtle-border theme-surface-background

const props = withDefaults(
  defineProps<{
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
    variant?: CardVariant
    headingSize?: "lg" | "sm"
    label?: string
    title?: string
  }>(),
  {
    accent: "1",
    variant: "framed",
    headingSize: "lg",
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
      class="mt-1 mb-2 font-bold text-accent"
      :class="
        props.headingSize === 'sm'
          ? '!text-sm leading-tight'
          : '!text-lg leading-snug'
      "
    >
      {{ title }}
    </h3>
    <div :class="{ 'mt-1': label && !title }">
      <slot />
    </div>
  </div>
</template>
