<script setup>
import { ref } from 'vue'
import PublicPageHero from '../../components/PublicPageHero.vue'
import { usePublicData } from '../../stores/publicData.js'
import { kisaTarih, tarih } from '../../lib/format.js'

const { state: publicData } = usePublicData()
const secili = ref(null)
</script>

<template>
  <div class="aurora-surface text-slate-200 relative overflow-hidden flex-1">
    <div class="aurora-grain" aria-hidden="true"></div>
    <PublicPageHero
      eyebrow="Galeri"
      title="Galeri"
      description="Atölyelerden, testlerden ve yarışmalardan kareler."
    />

    <section class="container-page relative z-10 py-14">
      <div v-if="publicData.yuklendi && publicData.galeri.length" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          v-for="g in publicData.galeri"
          :key="g.id"
          type="button"
          class="group aurora-card relative aspect-[4/3] overflow-hidden text-left hover:border-cyan-300/50 transition focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          @click="secili = g"
        >
          <img
            :src="g.gorsel"
            :alt="g.baslik"
            class="w-full h-full object-cover transition duration-300 group-hover:grayscale-[75%] group-hover:brightness-50 group-hover:scale-[1.03]"
          />
          <div class="absolute inset-0 flex items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition duration-300">
            <span class="font-display font-medium text-sm text-white leading-snug drop-shadow">{{ g.baslik }}</span>
          </div>
          <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-[2px] bg-[#040A24]/70 backdrop-blur-sm text-[11px] font-mono text-slate-200">
            {{ kisaTarih(g.tarih) }}
          </span>
        </button>
      </div>
      <div v-else-if="publicData.yuklendi" class="aurora-card p-12 text-center">
        <div class="text-sm font-display font-medium text-white">Henüz fotoğraf yok</div>
      </div>
    </section>

    <div
      v-if="secili"
      class="fixed inset-0 z-50 grid place-items-center bg-[#020617]/85 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      @click.self="secili = null"
      @keydown.esc="secili = null"
    >
      <div class="w-full max-w-3xl overflow-hidden rounded-[4px] border border-cyan-400/25 bg-[#06102C] shadow-2xl">
        <div class="relative aspect-[4/3] bg-[#03081C]">
          <img :src="secili.gorsel" :alt="secili.baslik" class="w-full h-full object-cover" />
          <button
            type="button"
            class="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#040A24]/75 border border-cyan-400/30 hover:border-cyan-300 text-slate-200 hover:text-white grid place-items-center text-sm transition"
            aria-label="Kapat"
            @click="secili = null"
          >
            ✕
          </button>
        </div>
        <div class="p-5 flex items-center justify-between gap-4 border-t border-cyan-400/15">
          <div>
            <h3 class="font-display text-lg font-medium text-white tracking-wide">{{ secili.baslik }}</h3>
            <p class="text-xs font-mono text-cyan-300/75 mt-0.5">{{ tarih(secili.tarih) }}</p>
          </div>
          <button type="button" class="aurora-btn !py-2 !px-4" @click="secili = null">
            <span>Kapat</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
