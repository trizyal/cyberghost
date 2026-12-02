---
layout: deck-base
tag: "04 // CARDS"
accent: "3"
---

<h2 class="mb-4 text-3xl font-bold">
  Boxes &amp; <span class="text-grad">DeckCards</span>
</h2>

<div class="grid grid-cols-3 gap-4">
  <DeckCard
    v-click="1"
    accent="1"
    variant="grad-bar"
    title="grad-bar"
    label="DeckCard grad-bar"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="accent"
    title="accent"
    label="DeckCard accent"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="tinted"
    title="tinted"
    label="DeckCard tinted"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="ghost"
    title="ghost"
    label="DeckCard ghost"
  >
  </DeckCard>
  <DeckCard
    v-click="1"
    accent="3"
    variant="highlight"
    title="highlight"
    label="DeckCard highlight"
  >
  </DeckCard>
</div>
