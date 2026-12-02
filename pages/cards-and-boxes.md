---
layout: deck-base
tag: "04 // METRICS_AND_CARDS"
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
    Use <code class="text-a3">variant="faq"</code> for accented border and
    <code class="text-a3">theme-bg</code> as background.
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="1"
    variant="grad-bar"
    title="grad-bar"
    label="DeckCard grad-bar"
  >
    Use <code class="text-a1">variant="grad-bar"</code> for
    <span class="font-mono">mono</span> titles and black bg.
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="accent"
    title="accent"
    label="DeckCard accent"
  >
    Use <code class="text-a2">variant="accent"</code> for the clean
    left-bordered card style used in timelines and lists.
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="4"
    variant="tinted"
    title="tinted"
    label="DeckCard tinted"
  >
    Use <code class="text-a4">variant="tinted"</code> for the bordered card
    style.
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="2"
    variant="gradient"
    title="gradient"
    label="DeckCard gradient"
  >
    Omit <code class="text-a2">variant="gradient"</code> for the box with accent
    borders and accented gradient background.
  </DeckCard>

  <DeckCard
    v-click="1"
    accent="3"
    variant="ghost"
    title="ghost"
    label="DeckCard ghost"
  >
    Omit <code class="text-a3">variant="ghost"</code> for the box with accent
    left border and nox border or background.
  </DeckCard>
</div>
