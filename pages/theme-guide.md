---
layout: deck-base
tag: "01 // SINGLE_FILE_STYLING"
accent: "1"
class: "flex flex-col justify-center gap-6"
---

<h2 class="text-3xl font-bold">
  How to Restyle in <span class="text-grad">One File</span>
</h2>

<div class="grid grid-cols-3 items-stretch gap-4">
  <DeckCard v-click="1" accent="1" label="01 // OPEN styles/theme.css">
    Change <code class="text-a1">--theme-bg</code>,
    <code class="text-a1">--theme-surface</code>, and the four semantic accent
    variables (<code class="text-a1">--theme-a1</code> through
    <code class="text-a1">--theme-a4</code>).
  </DeckCard>

  <DeckCard v-click="2" accent="2" label="02 // TWEAK GEOMETRY & FRAME">
    Update <code class="text-a2">--theme-radius</code> to switch between sharp
    HUD corners (<code class="text-a2">0px</code>) and soft UI cards (<code
      class="text-a2"
      >10px</code
    >), or set <code class="text-a2">--theme-frame-width: 0px</code>.
  </DeckCard>

  <DeckCard v-click="3" accent="3" label="03 // ZERO REWRITES IN SLIDES">
    Components take semantic slots (<code class="text-a3">accent="1..4"</code>)
    instead of hardcoded color names, so changing your palette updates every
    slide automatically.
  </DeckCard>
</div>

<div
  v-click="4"
  class="deck-panel font-mono text-xs flex items-center justify-between"
>
  <span class="text-muted">Active Palette Preview:</span>
  <div class="flex gap-2">
    <span data-accent="1" class="deck-pill">accent="1"</span>
    <span data-accent="2" class="deck-pill">accent="2"</span>
    <span data-accent="3" class="deck-pill">accent="3"</span>
    <span data-accent="4" class="deck-pill">accent="4"</span>
  </div>
</div>
