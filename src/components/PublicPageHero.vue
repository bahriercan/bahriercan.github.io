<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' }
})
</script>

<template>
  <section class="relative overflow-hidden">
    <!-- Arka planda yumuşak, yavaş nefes alan aurora ışık havuzu -->
    <div class="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[1100px] max-w-[125vw] h-[340px] opacity-60 aurora-drift" aria-hidden="true">
      <div class="w-full h-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(46,139,125,0.34),rgba(29,94,168,0.22)_46%,transparent_75%)] blur-3xl"></div>
    </div>

    <div class="container-page relative z-10 pt-28 sm:pt-32 pb-10">
      <div v-if="eyebrow" class="text-[11px] font-mono uppercase tracking-[0.24em] text-cyan-300/80">
        {{ eyebrow }}
      </div>
      <h1 class="mt-2.5 font-display font-light text-3xl sm:text-5xl text-white tracking-wide">
        {{ title }}
      </h1>
      <p v-if="description" class="mt-3 text-sm sm:text-base text-slate-300/80 max-w-2xl leading-relaxed">
        {{ description }}
      </p>
    </div>

    <!-- Tam genişlikte ince ufuk çizgisi ve süzülen ışık izi -->
    <div class="w-full relative z-10" aria-hidden="true">
      <div class="relative w-full h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent overflow-hidden">
        <div class="horizon-beam"></div>
      </div>
    </div>
  </section>
</template>
