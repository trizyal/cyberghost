<script setup lang="ts">
withDefaults(
  defineProps<{
    tag?: string
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
  }>(),
  {
    accent: "1",
  },
)
</script>

<template>
  <div
    class="slidev-layout relative grid h-full grid-cols-12 items-center gap-6"
  >
    <div class="col-span-7">
      <div
        v-if="tag"
        :data-accent="String(accent)"
        style="view-transition-name: section-tag"
        class="mb-1 font-mono text-xs text-accent"
      >
        &#10022; {{ tag }}
      </div>
      <slot />
    </div>

    <div class="relative col-span-5 flex h-96 items-center justify-center">
      <slot name="right" />
    </div>

    <!-- Optional full-slide overlays (e.g., SpotlightModal) -->
    <slot name="overlay" />
  </div>
</template>
