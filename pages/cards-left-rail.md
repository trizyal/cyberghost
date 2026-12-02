---
layout: deck-base
tag: "04 // RAIL_CARDS"
accent: "4"
---

<h2 class="mb-4 text-3xl font-bold">
  <span class="text-grad">DeckCards</span>
  with left rail.
</h2>

<div class="grid grid-cols-3 gap-4">
  <DeckCard
    v-click="1"
    accent="1"
    variant="rail"
    title="rail"
    label="DeckCard rail"
  >
    left-bar no-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="rail-tint"
    title="rail-tint"
    label="DeckCard rail-tint"
  >
    left-bar no-border accent-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="rail-grad"
    title="rail-grad"
    label="DeckCard rail-grad"
  >
    left-bar no-border gradient-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="rail-framed"
    title="rail-framed"
    label="DeckCard rail-framed"
  >
    left-bar accent-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="rail-framed-tint"
    title="rail-framed-tint"
    label="DeckCard rail-framed-tint"
  >
    left-bar accent-border accent-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="rail-framed-grad"
    title="rail-framed-grad"
    label="DeckCard rail-framed-grad"
  >
    left-bar accent-border gradient-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="rail-d-frame"
    title="rail-d-frame"
    label="DeckCard rail-d-frame"
  >
    left-bar theme-subtle-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="rail-d-frame-surface"
    title="rail-d-frame-surface"
    label="DeckCard rail-d-frame-surface"
  >
    left-bar theme-subtle-border theme-surface-background
  </DeckCard>
</div>
