---
layout: deck-base
tag: "06 // FLOWS_AND_VARIANTS"
accent: "2"
---

<script setup lang="ts">
  const pipelineSteps = [
    { badge: "INPUT DATA", operator: "-->", accent: "1" },
    { badge: "TRANSFORM", operator: "-->", accent: "3" },
    { badge: "OPTIMIZE", operator: "-->", accent: "2" },
    { badge: "SHIP OUTPUT", accent: "4" },
  ]
  const budgetBreakdown = [
    { name: "STAGE A", weight: 2 },
    { name: "STAGE B", weight: 3 },
    { name: "BOTTLENECK", weight: 6 },
    { name: "POLISH", weight: 3 },
  ]
</script>

<h2 class="mb-4 text-3xl font-bold">
  Step Flows &amp; <span class="text-grad-alt">Card Variants</span>
</h2>

<div class="text-xs text-muted">
  <p>
    &bull; Use <code class="text-a1">&lt;StepFlow&gt;</code> to create the
    following flow.<br />
    &bull; Pass an array of <code class="text-a1">&lt;FlowStep&gt;</code> with
    badge and optionally sub-text, operator in middle and accent.
  </p>
</div>
<StepFlow :steps="pipelineSteps" class="mb-2" />

<div class="text-xs text-muted">
  <p>
    &bull; Use <code class="text-a1">&lt;PipelineBar&gt;</code> to create the
    following flow.<br />
    &bull; Pass an array of
    <code class="text-a1">&lt;PipelineSegment&gt;</code> with name, weight and
    optionally, its accent color.
  </p>
</div>
<PipelineBar
  left-label="BUDGET BREAKDOWN // EXAMPLE_METRIC"
  right-label="16.6 ms (60 FPS)"
  :segments="budgetBreakdown"
  class="mb-2"
/>
