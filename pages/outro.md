---
layout: deck-base
tag: "07 // DEPLOY_AND_CONTACT"
accent: "3"
centerHeader: true
---

<div
  v-motion
  :initial="{ scale: 0.6, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 650, type: 'spring' } }"
  class="relative flex h-[82%] flex-col items-center justify-center text-center"
>
  <div
    class="pointer-events-none absolute h-72 w-72 rounded-full opacity-20 blur-3xl"
    style="background: var(--theme-grad-main)"
  />

  <h2 class="text-grad-hero mb-3 text-5xl font-bold">Questions &amp; Links</h2>
  <p class="mb-8 max-w-md text-sm text-muted">
    Run <code class="text-a1">npm run build</code> to export static HTML/JS/CSS
    for GitHub Pages, Cloudflare Pages, or Vercel.
  </p>

  <div class="relative z-10 flex max-w-full flex-wrap justify-center gap-4">
    <Pill
      prefix="Email:"
      value="you@example.com"
      href="mailto:you@example.com"
      accent="1"
      variant="tint-framed"
    />
    <Pill
      prefix="GitHub:"
      value="github.com/yourhandle"
      href="https://github.com"
      accent="3"
      variant="tint"
    />
    <Pill
      prefix="LinkedIn:"
      value="/in/yourhandle"
      href="https://linkedin.com"
      accent="2"
      variant="framed"
    />
    <Pill
      prefix="Live Deck:"
      value="slides.yourdomain.com"
      href="https://sli.dev"
      accent="4"
      variant="tint-framed"
    />
  </div>
</div>
