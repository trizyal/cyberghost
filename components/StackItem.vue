<script setup lang="ts">
withDefaults(
  defineProps<{
    z?: number
    pose?: string
  }>(),
  {
    z: 10,
    pose: "",
  },
)
</script>

<template>
  <div
    class="pointer-events-none absolute inset-0 flex items-center justify-center"
    :style="{ zIndex: z }"
  >
    <div
      class="pointer-events-auto flex w-full items-center justify-center"
      :class="pose"
    >
      <slot />
    </div>
  </div>
</template>
