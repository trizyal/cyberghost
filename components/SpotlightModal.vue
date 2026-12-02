<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src?: string
    srcs?: string[]
    label?: string
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
  }>(),
  {
    accent: "2",
  },
)
</script>

<template>
  <div
    :data-accent="String(props.accent)"
    class="fixed inset-6 z-40 flex items-center justify-center p-6 backdrop-blur-sm"
  >
    <div
      class="deck-panel flex max-h-full w-full max-w-3xl flex-col !p-3 shadow-2xl"
    >
      <div
        v-if="srcs && srcs.length"
        class="grid grid-cols-2 gap-2 overflow-hidden"
      >
        <div
          v-for="(item, idx) in srcs"
          :key="idx"
          class="aspect-video bg-bg flex items-center justify-center overflow-hidden"
        >
          <img :src="item" class="h-full w-full object-cover" />
        </div>
      </div>
      <div
        v-else
        class="aspect-video w-full overflow-hidden bg-black/60 flex items-center justify-center"
      >
        <img v-if="src" :src="src" class="h-full w-full object-contain" />
        <slot v-else>
          <div class="p-8 text-center font-mono text-xs text-muted">
            Spotlight Overlay Preview (<code class="text-accent">{{
              label || "SPOTLIGHT"
            }}</code
            >)<br />
            Pass <code class="text-accent">src="image.png"</code> or
            <code class="text-accent">:srcs="[...]"</code>
          </div>
        </slot>
      </div>
      <div v-if="label" class="mt-2 flex justify-between font-mono text-xs">
        <span class="text-accent">{{ label }}</span>
        <span class="text-muted opacity-60">OVERLAY_FOCUS</span>
      </div>
    </div>
  </div>
</template>
