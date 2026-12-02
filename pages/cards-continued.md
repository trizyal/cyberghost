---
layout: deck-base
tag: "04 // CARDS_CONTINUED"
accent: "3"
---

<h2 class="mb-4 text-3xl font-bold">
  Boxes &amp; <span class="text-grad">DeckCards</span>
</h2>

<div class="grid grid-cols-3 gap-4">
  <DeckCard
    v-click="1"
    accent="3"
    variant="faq"
    title="faq"
    label="DeckCard faq"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="box"
    title="box"
    label="DeckCard box"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="gradient"
    title="gradient"
    label="DeckCard gradient"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="default"
    title="default"
    label="DeckCard default"
  >
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="surface"
    title="surface"
    label="DeckCard surface"
  >
  </DeckCard>
</div>
