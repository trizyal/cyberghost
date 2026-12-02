---
layout: deck-base
tag: "04 // CARDS"
accent: "3"
---

<h2 class="mb-4 text-3xl font-bold">
  Box <span class="text-grad">DeckCards</span>
</h2>

<div class="grid grid-cols-3 gap-4">
  <DeckCard
    v-click="1"
    accent="3"
    variant="framed"
    title="framed"
    label="DeckCard framed"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="framed-tint"
    title="framed-tint"
    label="DeckCard framed-tint"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="framed-grad"
    title="framed-grad"
    label="DeckCard framed-grad"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="d-framed"
    title="d-framed"
    label="DeckCard d-framed"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="d-framed-surface"
    title="d-framed-surface"
    label="DeckCard d-framed-surface"
  >
  </DeckCard>
</div>
