<script setup>
import { computed } from 'vue'
import PublicPageHero from '../../components/PublicPageHero.vue'
import { usePublicData } from '../../stores/publicData.js'
import { tarih } from '../../lib/format.js'

const { state: publicData, turBul, projeBul } = usePublicData()
const yapilanlar = computed(() =>
  publicData.etkinlikler.filter((event) => event.durum === 'yapildi')
)
const acikZamanCizelgesi = computed(() =>
  yapilanlar.value
    .sort((a, b) => new Date(b.baslangic) - new Date(a.baslangic))
)

const stats = computed(() => {
  const toplantiSayisi = yapilanlar.value.length
  const toplamKatilim = yapilanlar.value.reduce((acc, event) => acc + (event.katilimci_sayisi || 0), 0)
  const ortKatilim = toplantiSayisi ? (toplamKatilim / toplantiSayisi).toFixed(1) : '—'
  const publicProjeSayisi = publicData.projeler.length
  const aktifProjeSayisi = publicData.projeler.filter((project) => project.durum === 'Aktif').length

  return [
    { label: 'Yapılan etkinlik', value: publicData.yuklendi ? toplantiSayisi : '—' },
    { label: 'Ortalama katılım', value: publicData.yuklendi && toplantiSayisi ? `${ortKatilim} kişi` : '—' },
    { label: 'Herkese açık proje', value: publicData.yuklendi ? publicProjeSayisi : '—' },
    { label: 'Aktif proje', value: publicData.yuklendi ? aktifProjeSayisi : '—' }
  ]
})
</script>

<template>
  <div class="aurora-surface text-slate-200 relative overflow-hidden flex-1">
    <div class="aurora-grain" aria-hidden="true"></div>
    <PublicPageHero
      eyebrow="İlerleme"
      title="Yolculuğumuz"
      description="Toplantılarımızın ve çalışmalarımızın herkese açık özeti."
    />

    <section class="container-page relative z-10 py-14 space-y-10">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="s in stats" :key="s.label" class="aurora-card p-6">
          <div class="font-display font-light text-3xl text-white tracking-wider">{{ s.value }}</div>
          <div class="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-cyan-300/75">{{ s.label }}</div>
        </div>
      </div>

      <div v-if="publicData.yuklendi && acikZamanCizelgesi.length" class="relative pl-6 border-l border-cyan-400/20 space-y-5">
        <article
          v-for="e in acikZamanCizelgesi"
          :key="e.id"
          class="relative aurora-card p-6 hover:border-cyan-300/45 transition"
        >
          <span
            class="absolute -left-[29px] top-7 w-2.5 h-2.5 rotate-45 bg-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.8)] ring-4 ring-[#040A24]"
            aria-hidden="true"
          ></span>
          <div class="flex flex-wrap items-center gap-2 text-[11px]">
            <span class="font-mono text-slate-400">{{ tarih(e.baslangic) }}</span>
            <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
              {{ turBul(e.tur)?.ad || e.tur }}
            </span>
            <span v-if="e.proje && projeBul(e.proje)" class="px-2 py-0.5 rounded-[2px] bg-white/5 text-slate-300">
              {{ projeBul(e.proje).ad }}
            </span>
          </div>
          <h3 class="mt-2.5 font-display font-medium text-lg text-white tracking-wide">{{ e.baslik }}</h3>
          <p v-if="e.public_ozet" class="mt-1.5 text-sm text-slate-300/80 leading-relaxed">{{ e.public_ozet }}</p>
          <div class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 font-mono">
            <span v-if="e.katilimci_sayisi">{{ e.katilimci_sayisi }} katılımcı</span>
            <span v-if="e.yer">{{ e.yer }}</span>
          </div>
        </article>
      </div>
      <div v-else-if="publicData.yuklendi" class="aurora-card p-12 text-center">
        <div class="text-sm font-display font-medium text-white">Zaman çizelgesi boş</div>
        <p class="mt-1.5 text-xs text-slate-400">Herkese açık özeti olan toplantılar ve etkinlikler burada kronolojik olarak listelenecek.</p>
      </div>
    </section>
  </div>
</template>
