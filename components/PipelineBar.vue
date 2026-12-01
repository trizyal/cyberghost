<script setup lang="ts">
export interface PipelineSegment {
  name: string
  weight: number
  color?: string
}

defineProps<{
  leftLabel?: string
  rightLabel?: string
  segments: PipelineSegment[]
}>()

const palette = [
  'var(--theme-a3)',
  'var(--theme-a2)',
  'var(--theme-a4)',
  'var(--theme-a1)',
]
</script>

<template>
  <div class="deck-panel font-mono text-[10px]">
    <div v-if="leftLabel || rightLabel" class="mb-1.5 flex justify-between">
      <span class="text-a1">{{ leftLabel }}</span>
      <span class="text-a2">{{ rightLabel }}</span>
    </div>
    <div class="flex h-5 gap-1 overflow-hidden">
      <div
        v-for="(seg, idx) in segments"
        :key="seg.name"
        :style="{
          flex: seg.weight,
          backgroundColor: seg.color || palette[idx % palette.length],
        }"
        class="flex items-center justify-center px-1 font-bold text-slate-950 truncate"
      >
        {{ seg.name }}
      </div>
    </div>
  </div>
</template>
