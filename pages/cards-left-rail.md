---
layout: deck-base
tag: "05 // CARDS"
accent: "3"
---

<h2 class="mb-4 text-3xl font-bold">
  <span class="text-grad">DeckCards</span>
  with left rail.
</h2>

<div class="grid grid-cols-3 gap-4">
  <DeckCard
    v-click="1"
    accent="1"
    variant="rail-grad"
    title="rail-grad"
    label="DeckCard rail-grad"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="rail-d-frame-surface"
    title="rail-d-frame-surface"
    label="DeckCard rail-d-frame-surface"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="rail-framed-tint"
    title="rail-framed-tint"
    label="DeckCard rail-framed-tint"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="rail"
    title="rail"
    label="DeckCard rail"
  >
  </DeckCard>
  <DeckCard
    v-click="1"
    accent="3"
    variant="rail-tint"
    title="rail-tint"
    label="DeckCard rail-tint"
  >
  </DeckCard>
</div>
