---
layout: deck-base
tag: "03 // CARDS"
accent: "3"
---

<h2 class="mb-4 text-3xl font-bold">
  Box <span class="text-grad">DeckCards</span>
</h2>

<div class="grid grid-cols-3 gap-4">
  <DeckCard
    v-click="1"
    accent="1"
    variant="tint"
    title="tint"
    label="DeckCard tint"
  >
    no-border accent-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="grad"
    title="grad"
    label="DeckCard grad"
  >
    no-border gradient-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="surface"
    title="surface"
    label="DeckCard surface"
  >
    no-border theme-surface-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="framed-tint"
    title="framed-tint"
    label="DeckCard framed-tint"
  >
    accent-border accent-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="framed-grad"
    title="framed-grad"
    label="DeckCard framed-grad"
  >
    accent-border gradient-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="framed-surface"
    title="framed-surface"
    label="DeckCard framed-surface"
  >
    accent-border theme-surface-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="framed"
    title="framed"
    label="DeckCard framed"
  >
    accent-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="d-framed"
    title="d-framed"
    label="DeckCard d-framed"
  >
    theme-subtle-border no-background
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="d-framed-surface"
    title="d-framed-surface"
    label="DeckCard d-framed-surface"
  >
    theme-subtle-border theme-surface-background
  </DeckCard>
</div>
