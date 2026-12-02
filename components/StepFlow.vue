<script setup lang="ts">
export interface FlowStep {
  badge: string
  sub?: string
  operator?: string
  accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
}

defineProps<{
  steps: FlowStep[]
}>()
</script>

<template>
  <div
    class="deck-panel flex flex-wrap items-center justify-between gap-3 font-mono text-xs"
  >
    <template v-for="(step, idx) in steps" :key="step.badge">
      <div
        :data-accent="String(step.accent || (idx % 4) + 1)"
        class="flex flex-col items-center gap-1.5"
      >
        <span class="deck-pill">{{ step.badge }}</span>
        <span v-if="step.sub" class="text-accent text-[11px]">{{
          step.sub
        }}</span>
      </div>
      <span
        v-if="step.operator && idx < steps.length - 1"
        :data-accent="String(((idx + 1) % 4) + 1)"
        class="text-accent"
      >
        {{ step.operator }}
      </span>
    </template>
  </div>
</template>
