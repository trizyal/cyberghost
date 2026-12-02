---
layout: deck-split
---

<div
  v-motion
  :initial="{ scale: 0.75, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 600, type: 'spring' } }"
>
  <div
    data-accent="2"
    style="view-transition-name: section-tag"
    class="deck-pill mb-4 inline-flex items-center gap-2 tracking-widest uppercase"
  >
    <span>&#10022; 00 // MODULAR SLIDEV TEMPLATE</span>
  </div>

  <h1 class="mb-4 text-5xl leading-tight font-bold tracking-tight">
    Your Talk Title <span class="text-grad">Goes Right Here.</span>
  </h1>

  <div class="mb-6 space-y-2 text-muted">
    <p>
      &#10022; Edit <code class="text-a1">styles/theme.css</code> to reskin the
      entire deck at once.
    </p>
    <p>&#10022; Assemble slides from reusable layouts and components.</p>
  </div>

  <div class="flex items-center gap-1.5 opacity-85">
    <span class="h-1.5 w-8 bg-a1" />
    <span class="h-1.5 w-4 bg-a2" />
    <span class="h-1.5 w-12 bg-a3" />
    <span class="h-1.5 w-3 bg-a4" />
    <span class="ml-2 font-mono text-xs text-a2">// SINGLE_FILE_THEME</span>
    <span class="ml-2 font-mono text-xs text-a4">READY</span>
  </div>
</div>

::right::

<MediaFrame aspect="square" accent="1" label="00 // HERO_VIEWPORT">
  <div class="p-6 text-center font-mono text-xs space-y-2">
    <div class="text-a1 font-bold text-sm">CUSTOM COMPONENT SLOT</div>
    <p class="text-muted">
      Replace <code class="text-a2">&lt;MediaFrame&gt;</code> with a live WebGL
      shader, video, or image from <code class="text-a1">public/</code>.
    </p>
  </div>
</MediaFrame>

<StackItem v-click="2">
  <ShaderModelFrame
    src="/glb/Avocado.glb"
    aspect="square"
    accent="1"
    label="01 // GLB_SHADER_PASS"
  />
</StackItem>
