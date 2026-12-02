---
layout: deck-base
tag: "05 // TOP_RAIL_CARDS"
accent: "1"
---

<h2 class="mb-4 text-3xl font-bold">
  <span class="text-grad">DeckCards</span>
  with top rail.
</h2>

<div class="grid grid-cols-3 gap-4">
  <DeckCard
    v-click="1"
    accent="1"
    variant="t-rail"
    title="t-rail"
    label="DeckCard t-rail"
  >
    left-bar no-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="t-rail-tint"
    title="t-rail-tint"
    label="DeckCard t-rail-tint"
  >
    left-bar no-border accent-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="t-rail-grad"
    title="t-rail-grad"
    label="DeckCard t-rail-grad"
  >
    left-bar no-border gradient-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="t-rail-framed"
    title="t-rail-framed"
    label="DeckCard t-rail-framed"
  >
    left-bar accent-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="t-rail-framed-tint"
    title="t-rail-framed-tint"
    label="DeckCard t-rail-framed-tint"
  >
    left-bar accent-border accent-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="t-rail-framed-grad"
    title="t-rail-framed-grad"
    label="DeckCard t-rail-framed-grad"
  >
    left-bar accent-border gradient-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="t-rail-d-frame"
    title="t-rail-d-frame"
    label="DeckCard t-rail-d-frame"
  >
    left-bar theme-subtle-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="t-rail-d-frame-surface"
    title="t-rail-d-frame-surface"
    label="DeckCard t-rail-d-frame-surface"
  >
    left-bar theme-subtle-border theme-surface-background
  </DeckCard>
</div>
