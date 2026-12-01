---
layout: deck-base
tag: "03 // FLOWS_AND_VARIANTS"
accent: "4"
---

<script setup lang="ts">
const pipelineSteps = [
  { badge: 'INPUT DATA', operator: '-->', accent: '1' },
  { badge: 'TRANSFORM', operator: '-->', accent: '3' },
  { badge: 'OPTIMIZE', operator: '-->', accent: '2' },
  { badge: 'SHIP OUTPUT', accent: '4' },
]
</script>

<h2 class="mb-4 text-3xl font-bold">
  Step Flows &amp; <span class="text-grad-alt">Card Variants</span>
</h2>

<StepFlow :steps="pipelineSteps" class="mb-5" />

<div class="grid grid-cols-2 gap-5">
  <DeckCard
    v-click="1"
    accent="1"
    variant="gradient"
    label="VARIANT • gradient"
    title="Feature / Milestone Highlight"
  >
    Use <code class="text-a1">variant="gradient"</code> for two-column comparisons, course years, or architectural pillars.
  </DeckCard>

  <DeckCard
    v-click="2"
    accent="2"
    variant="gradient"
    label="DATA-DRIVEN • StepFlow"
    title="Pipelines & Timelines"
  >
    Pass a simple array of steps (with optional <code class="text-a2">operator</code> or <code class="text-a2">sub</code> dates) to <code class="text-a2">&lt;StepFlow&gt;</code> above.
  </DeckCard>
</div>
