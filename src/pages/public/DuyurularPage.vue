<script setup>
import { ref, computed } from 'vue'
import PublicPageHero from '../../components/PublicPageHero.vue'
import { usePublicData } from '../../stores/publicData.js'
import { tarih } from '../../lib/format.js'

const { state: publicData, duyuruKategoriBul } = usePublicData()
const seciliKategori = ref('hepsi')

const filtrelenmis = computed(() => {
  const list = [...publicData.duyurular].sort((a, b) => new Date(b.tarih) - new Date(a.tarih))
  if (seciliKategori.value === 'hepsi') return list
  return list.filter((d) => d.kategori === seciliKategori.value)
})
</script>

<template>
  <div class="aurora-surface text-slate-200 relative overflow-hidden flex-1">
    <div class="aurora-grain" aria-hidden="true"></div>
    <PublicPageHero
      eyebrow="Duyurular"
      title="Duyurular ve Yazılar"
      description="Kulüpten haberler, yarışma günlükleri ve teknik yazılar."
    />

    <section class="container-page relative z-10 py-14 space-y-8">
      <div v-if="publicData.yuklendi && publicData.duyurular.length" class="flex flex-wrap gap-2">
        <button
          type="button"
          class="px-3.5 py-1.5 rounded-[2px] text-[11px] font-mono uppercase tracking-[0.16em] border transition"
          :class="seciliKategori === 'hepsi'
            ? 'bg-cyan-400/15 text-cyan-100 border-cyan-300/60'
            : 'bg-[#07102E]/60 text-slate-300 border-cyan-400/20 hover:border-cyan-300/45 hover:text-white'"
          @click="seciliKategori = 'hepsi'"
        >
          Tümü ({{ publicData.duyurular.length }})
        </button>
        <button
          v-for="k in publicData.duyuruKategorileri"
          :key="k.id"
          type="button"
          class="px-3.5 py-1.5 rounded-[2px] text-[11px] font-mono uppercase tracking-[0.16em] border transition"
          :class="seciliKategori === k.id
            ? 'bg-cyan-400/15 text-cyan-100 border-cyan-300/60'
            : 'bg-[#07102E]/60 text-slate-300 border-cyan-400/20 hover:border-cyan-300/45 hover:text-white'"
          @click="seciliKategori = k.id"
        >
          {{ k.ad }}
        </button>
      </div>

      <div v-if="publicData.yuklendi && filtrelenmis.length" class="grid gap-5 md:grid-cols-2">
        <template v-for="d in filtrelenmis" :key="d.id">
          <a
            v-if="d.baglanti_url && d.harici"
            :href="d.baglanti_url"
            target="_blank"
            rel="noopener noreferrer"
            class="group aurora-card p-6 flex flex-col justify-between hover:border-cyan-300/60 hover:-translate-y-0.5 transition duration-200 cursor-pointer"
          >
            <div>
              <div class="flex items-center justify-between gap-2 text-[11px]">
                <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                  {{ duyuruKategoriBul(d.kategori)?.ad || d.kategori }}
                </span>
                <span class="text-slate-400 font-mono">{{ tarih(d.tarih) }}</span>
              </div>
              <h2 class="mt-3.5 font-display font-medium text-lg text-white tracking-wide group-hover:text-cyan-100 transition">
                {{ d.baslik }}
              </h2>
              <p class="mt-2 text-sm text-slate-300/80 leading-relaxed whitespace-pre-line">{{ d.ozet }}</p>
            </div>
            <div class="mt-5 pt-3 border-t border-cyan-400/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-300/90 group-hover:text-cyan-100 transition">
              <span>{{ d.baglanti_etiket }}</span>
              <span aria-hidden="true" class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </div>
          </a>

          <RouterLink
            v-else-if="d.baglanti_url"
            :to="d.baglanti_url"
            class="group aurora-card p-6 flex flex-col justify-between hover:border-cyan-300/60 hover:-translate-y-0.5 transition duration-200 cursor-pointer"
          >
            <div>
              <div class="flex items-center justify-between gap-2 text-[11px]">
                <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                  {{ duyuruKategoriBul(d.kategori)?.ad || d.kategori }}
                </span>
                <span class="text-slate-400 font-mono">{{ tarih(d.tarih) }}</span>
              </div>
              <h2 class="mt-3.5 font-display font-medium text-lg text-white tracking-wide group-hover:text-cyan-100 transition">
                {{ d.baslik }}
              </h2>
              <p class="mt-2 text-sm text-slate-300/80 leading-relaxed whitespace-pre-line">{{ d.ozet }}</p>
            </div>
            <div class="mt-5 pt-3 border-t border-cyan-400/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-300/90 group-hover:text-cyan-100 transition">
              <span>{{ d.baglanti_etiket }}</span>
              <span aria-hidden="true" class="transition-transform duration-200 group-hover:translate-x-1">›</span>
            </div>
          </RouterLink>

          <article
            v-else
            class="aurora-card p-6 hover:border-cyan-300/45 transition"
          >
            <div class="flex items-center justify-between gap-2 text-[11px]">
              <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                {{ duyuruKategoriBul(d.kategori)?.ad || d.kategori }}
              </span>
              <span class="text-slate-400 font-mono">{{ tarih(d.tarih) }}</span>
            </div>
            <h2 class="mt-3.5 font-display font-medium text-lg text-white tracking-wide">{{ d.baslik }}</h2>
            <p class="mt-2 text-sm text-slate-300/80 leading-relaxed whitespace-pre-line">{{ d.ozet }}</p>
          </article>
        </template>
      </div>
      <div v-else-if="publicData.yuklendi" class="aurora-card p-12 text-center">
        <div class="text-sm font-display font-medium text-white">Henüz duyuru yok</div>
      </div>
    </section>
  </div>
</template>
