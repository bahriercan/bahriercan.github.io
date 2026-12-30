<script setup>
import { computed } from 'vue'
import PublicPageHero from '../../components/PublicPageHero.vue'
import { usePublicData } from '../../stores/publicData.js'

const { state: publicData } = usePublicData()
const acikProjeler = computed(() => publicData.projeler)
</script>

<template>
  <div class="aurora-surface text-slate-200 relative overflow-hidden flex-1">
    <div class="aurora-grain" aria-hidden="true"></div>
    <PublicPageHero
      eyebrow="Takımlar"
      title="Takımlarımız ve Projelerimiz"
      description="TEKNOFEST'te yarıştığımız projeler ve onları geliştiren ekipler."
    />

    <section class="container-page relative z-10 py-14">
      <div v-if="publicData.yuklendi && acikProjeler.length" class="grid gap-6 md:grid-cols-2">
        <article
          v-for="p in acikProjeler"
          :key="p.id"
          class="aurora-card p-6 sm:p-7 flex flex-col hover:border-cyan-300/45 transition"
        >
          <div class="flex flex-wrap items-center gap-2 text-[11px]">
            <span class="px-2.5 py-0.5 rounded-[2px] border border-cyan-400/30 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
              {{ p.alan }}
            </span>
            <span class="px-2.5 py-0.5 rounded-[2px] font-mono bg-white/5 text-slate-300">{{ p.sezon }}</span>
            <span class="ml-auto px-2.5 py-0.5 rounded-[2px] border border-emerald-400/30 bg-emerald-400/10 text-emerald-200 font-medium">
              {{ p.durum }}
            </span>
          </div>

          <h2 class="mt-4 font-display font-medium text-xl text-white tracking-wide">{{ p.ad }}</h2>
          <p class="mt-2 text-sm text-slate-300/80 leading-relaxed flex-1">{{ p.ozet }}</p>

          <div class="mt-6 pt-4 border-t border-cyan-400/10 flex items-center justify-between gap-4">
            <span class="text-xs text-slate-400">Proje kodu</span>
            <span class="text-xs font-mono text-cyan-200">{{ p.kod }}</span>
          </div>
        </article>
      </div>
      <div v-else-if="publicData.yuklendi" class="aurora-card p-12 text-center">
        <div class="text-sm font-display font-medium text-white">Henüz proje tanıtımı yok</div>
        <p class="mt-1.5 text-xs text-slate-400">Proje kararı verildiğinde tanıtımlar burada yer alacak.</p>
      </div>
    </section>
  </div>
</template>
