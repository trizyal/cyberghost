---
layout: deck-split
tag: "02 // SPLIT_LAYOUT_AND_STACKS"
accent: "2"
---

<h2 class="mb-4 text-3xl font-bold">
  Using <span class="text-grad">deck-split</span> &amp; Stacked Media
</h2>

<div class="space-y-3">
  <DeckCard
    v-click="1"
    accent="1"
    variant="rail-framed-tint"
    label="01 // LEFT COLUMN (DEFAULT SLOT)"
  >
    Set <code class="text-a1">layout: deck-split</code> in the slide
    frontmatter. Everything above <code class="text-a1">::right::</code> renders
    in the 7-column left pane.
  </DeckCard>

  <DeckCard
    v-click="2"
    accent="2"
    variant="rail-framed-tint"
    label="02 // LAYERED MEDIA (::right::)"
  >
    Wrap <code class="text-a2">&lt;MediaFrame&gt;</code> inside
    <code class="text-a2">&lt;StackItem :z="..." pose="..."&gt;</code> with
    matching <code class="text-a2">v-click</code> numbers to stack screenshots
    on each click.
  </DeckCard>

  <DeckCard
    v-click="3"
    accent="4"
    variant="rail-framed-tint"
    label="03 // FULL-SLIDE SPOTLIGHT (::overlay::)"
  >
    Place <code class="text-a4">&lt;SpotlightModal&gt;</code> under
    <code class="text-a4">::overlay::</code> to pop a full-screen comparison or
    meme over both columns (click once more to preview).
  </DeckCard>
</div>

::right::

<StackItem v-click="1" :z="10" pose="-rotate-2">
  <MediaFrame aspect="portrait" accent="1" label="01 // LAYER_ONE" />
</StackItem>

<StackItem v-click="2" :z="20" pose="translate-x-3 translate-y-2 rotate-2">
  <MediaFrame aspect="landscape" accent="2" label="02 // LAYER_TWO" />
</StackItem>

<StackItem v-click="3" :z="30" pose="translate-x-5 translate-y-4 -rotate-1">
  <MediaFrame aspect="square" accent="4" label="03 // LAYER_THREE" />
</StackItem>

::overlay::

<SpotlightModal v-click="4" accent="2" label="04 // FULL_SLIDE_SPOTLIGHT" />
