<script setup lang="ts">
withDefaults(
  defineProps<{
    tag?: string
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
    centerHeader?: boolean
    class?: string
  }>(),
  {
    accent: "1",
    centerHeader: false,
  },
)
</script>

<template>
  <div class="slidev-layout relative h-full w-full" :class="$props.class">
    <div
      v-if="tag"
      :data-accent="String(accent)"
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-accent"
      :class="{ 'text-center tracking-widest uppercase mb-3': centerHeader }"
    >
      &#10022; {{ tag }}
    </div>
    <slot />
  </div>
</template>
