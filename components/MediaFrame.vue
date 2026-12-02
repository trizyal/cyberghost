<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src?: string
    label?: string
    aspect?: "landscape" | "portrait" | "square"
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
  }>(),
  {
    aspect: "landscape",
    accent: "1",
  },
)

const aspectClasses = {
  landscape: "aspect-video w-full max-w-md",
  portrait: "aspect-[3/4] h-80",
  square: "aspect-square h-72",
}
</script>

<template>
  <div
    :data-accent="String(props.accent)"
    class="deck-panel flex flex-col overflow-hidden shadow-2xl !p-2"
    :class="aspectClasses[props.aspect]"
  >
    <div
      class="relative flex-1 overflow-hidden bg-black/50 flex items-center justify-center"
    >
      <img
        v-if="src"
        :src="src"
        :alt="label || 'Slide media'"
        class="h-full w-full object-cover"
      />
      <slot v-else>
        <div class="p-4 text-center font-mono text-xs text-muted">
          [ Drop image in <code class="text-accent">public/</code> and pass
          <code class="text-accent">src="..."</code> ]
        </div>
      </slot>
    </div>
    <div
      v-if="label"
      class="mt-1.5 flex items-center justify-between px-1 font-mono text-[10px]"
    >
      <span class="text-accent">{{ label }}</span>
      <span class="text-muted opacity-60">VIEWPORT</span>
    </div>
  </div>
</template>
