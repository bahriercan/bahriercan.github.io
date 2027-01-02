<script setup>
import { computed } from 'vue'
import logoUrl from '../assets/club-logo-aurora.png'
import { usePublicData } from '../stores/publicData.js'
import { gunAy, saat, kisaTarih } from '../lib/format.js'

const { state: publicData, turBul, projeBul, duyuruKategoriBul } = usePublicData()
const site = computed(() => publicData.site)

const yaklasanEtkinlikler = computed(() =>
  publicData.etkinlikler
    .filter((e) => e.durum === 'planlandi' && new Date(e.baslangic) >= new Date())
    .sort((a, b) => new Date(a.baslangic) - new Date(b.baslangic))
)

const sonDuyurular = computed(() =>
  [...publicData.duyurular]
    .sort((a, b) => new Date(b.tarih) - new Date(a.tarih))
    .slice(0, 3)
)

const aktifProjeler = computed(() => publicData.projeler)
const miniGaleri = computed(() => publicData.galeri.slice(0, 4))

const ozetRakamlar = computed(() => [
  { label: 'Açık Proje', value: publicData.projeler.length },
  { label: 'Duyuru', value: publicData.duyurular.length },
  { label: 'Tamamlanan Etkinlik', value: publicData.etkinlikler.filter((e) => e.durum === 'yapildi').length },
  { label: 'Hedef Sezon', value: site.value.hedefSezon || '—' }
])

const instagramHandle = computed(() => {
  if (!site.value.sosyal.instagram) return ''
  const match = site.value.sosyal.instagram.replace(/\/+$/, '').split('/').pop()
  return match ? '@' + match : 'Instagram'
})

const heroKategoriler = computed(() => [
  {
    no: '01',
    to: '/takimlar',
    baslik: 'Takımlarımız',
    rozet: `${aktifProjeler.value.length} aktif proje`,
    aciklama: 'İHA, su altı ve yapay zeka ekipleri',
    ikon: 'takim'
  },
  {
    no: '02',
    to: '/ilerleme',
    baslik: 'Yolculuğumuz',
    rozet: `${publicData.etkinlikler.filter((e) => e.durum === 'yapildi').length} etkinlik`,
    aciklama: 'Toplantı arşivi ve sezon ilerlemesi',
    ikon: 'yolculuk'
  },
  {
    no: '03',
    to: '/duyurular',
    baslik: 'Duyurular',
    rozet: `${publicData.duyurular.length} yazı`,
    aciklama: 'Atölye haberleri ve teknik notlar',
    ikon: 'duyuru'
  },
  {
    no: '04',
    to: '/galeri',
    baslik: 'Galeri',
    rozet: `${publicData.galeri.length} kare`,
    aciklama: 'Atölye ve test çalışmalarından kareler',
    ikon: 'galeri'
  }
])

function kartIsikGuncelle(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
</script>

<template>
  <div class="aurora-surface text-slate-200 relative overflow-hidden">
    <!-- 1. HERO (Ekteki aurora tasarımına uygun) -->
    <section class="relative min-h-screen flex flex-col justify-between overflow-hidden">
      <!-- Merkezlenmiş dengeli aurora arka planı ve ince gren -->
      <div class="aurora-glow aurora-drift !inset-[-10%]" aria-hidden="true"></div>
      <div class="absolute inset-0 pointer-events-none opacity-80 aurora-drift flex items-center justify-center" aria-hidden="true">
        <svg class="h-full w-full max-w-[1400px] overflow-visible" viewBox="0 0 1000 760" fill="none" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="auroraRibbon" x1="12%" y1="0%" x2="88%" y2="95%">
              <stop offset="0%" stop-color="#1D5EA8" stop-opacity="0.88" />
              <stop offset="50%" stop-color="#2E8B7D" stop-opacity="0.82" />
              <stop offset="100%" stop-color="#9AA85C" stop-opacity="0.72" />
            </linearGradient>
            <filter id="ribbonBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="52" />
            </filter>
          </defs>
          <path
            d="M220 90 C440 -10, 740 80, 780 310 C820 520, 560 660, 320 600 C120 540, 60 260, 220 90 Z"
            fill="url(#auroraRibbon)"
            filter="url(#ribbonBlur)"
            opacity="0.72"
          />
          <ellipse cx="740" cy="480" rx="230" ry="180" fill="#9AA85C" opacity="0.34" filter="url(#ribbonBlur)" />
          <ellipse cx="260" cy="280" rx="220" ry="200" fill="#1D5EA8" opacity="0.45" filter="url(#ribbonBlur)" />
        </svg>
      </div>
      <div class="aurora-grain" aria-hidden="true"></div>
      <!-- Hero alt kenarında yumuşak 200px dikey erime -->
      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-b from-transparent via-[#040A24]/70 to-[#040A24]" aria-hidden="true"></div>

      <div class="container-page relative z-10 w-full flex-1 flex flex-col items-center justify-between text-center pt-24 sm:pt-28 pb-20">
        <div class="w-full flex flex-col items-center">
          <!-- Kulüp logosu -->
          <div class="relative mx-auto mb-6 flex items-center justify-center">
            <div
              class="pointer-events-none absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(46,139,125,0.10)_52%,transparent_75%)] blur-xl"
              aria-hidden="true"
            ></div>
            <img
              :src="logoUrl"
              :alt="site.kulupAdi"
              class="relative h-28 sm:h-32 lg:h-[138px] w-auto object-contain drop-shadow-[0_0_22px_rgba(103,232,249,0.24)] select-none"
            />
          </div>

          <h1 class="font-display font-light text-4xl sm:text-6xl lg:text-[4.25rem] uppercase tracking-[0.28em] pl-[0.28em] text-white leading-[1.1]">
            {{ site.kulupAdi }}
          </h1>
          <p class="mt-4 text-xs sm:text-sm uppercase tracking-[0.22em] pl-[0.22em] text-slate-300/90">
            TEKNOFEST Takımı ve Teknoloji Kulübü
          </p>

          <!-- 4'lü Etkileşimli Cam Görev Kartları (Command Dock) -->
          <div class="mt-12 max-w-4xl w-full grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-left">
            <RouterLink
              v-for="k in heroKategoriler"
              :key="k.to"
              :to="k.to"
              class="hero-dock-card group p-5 flex flex-col justify-between min-h-[168px]"
              @mousemove="kartIsikGuncelle"
            >
              <div class="relative z-10">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[11px] tracking-[0.18em] text-cyan-300/65">{{ k.no }}</span>
                  <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 font-mono text-[10px] text-cyan-200/90 whitespace-nowrap">
                    {{ k.rozet }}
                  </span>
                </div>

                <div class="mt-5 flex items-center gap-2.5 text-cyan-200">
                  <!-- Minimalist ikonlar -->
                  <svg v-if="k.ikon === 'takim'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 2L15.5 9.5L22 12L15.5 14.5L12 22L8.5 14.5L2 12L8.5 9.5L12 2Z" />
                  </svg>
                  <svg v-else-if="k.ikon === 'yolculuk'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                  </svg>
                  <svg v-else-if="k.ikon === 'duyuru'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
                    <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
                    <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
                  </svg>
                  <svg v-else class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>

                  <span class="font-display font-medium text-xs uppercase tracking-[0.16em] text-white">
                    {{ k.baslik }}
                  </span>
                </div>

                <p class="mt-2 text-xs text-slate-300/75 leading-relaxed">
                  {{ k.aciklama }}
                </p>
              </div>

              <div class="relative z-10 mt-5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-cyan-300/80 group-hover:text-cyan-100 transition">
                <span>Keşfet</span>
                <span aria-hidden="true" class="transition-transform duration-300 group-hover:translate-x-1">›</span>
              </div>
            </RouterLink>
          </div>
        </div>

        <!-- Alt orta sosyal/iletişim satırı -->
        <div class="mt-14 flex flex-wrap items-center justify-center gap-6 text-xs text-cyan-300/80 tracking-wide">
          <a
            v-if="site.sosyal.instagram"
            :href="site.sosyal.instagram"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 hover:text-cyan-100 transition"
          >
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
            </svg>
            <span>{{ instagramHandle }}</span>
          </a>
          <a
            v-if="site.sosyal.github"
            :href="site.sosyal.github"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 hover:text-cyan-100 transition"
          >
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            v-if="site.sosyal.eposta"
            :href="'mailto:' + site.sosyal.eposta"
            class="inline-flex items-center gap-2 hover:text-cyan-100 transition"
          >
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 6l-10 7L2 6" />
            </svg>
            <span>{{ site.sosyal.eposta }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Alt bölümler: yumuşak atmosferik aurora devamlılığı -->
    <div class="relative overflow-hidden">
      <div class="aurora-grain" aria-hidden="true"></div>

      <!-- Hero ile alt bölümler arasında baştan sona ince, zarif ufuk çizgisi -->
      <div class="w-full relative z-10" aria-hidden="true">
        <div class="relative w-full h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent overflow-hidden">
          <div class="horizon-beam"></div>
        </div>
      </div>

      <!-- Alt bölümlerde kesintisiz devam eden çok hafif aurora ışık havuzu -->
      <div class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] max-w-[120vw] h-[540px] opacity-35 aurora-drift" aria-hidden="true">
        <div class="w-full h-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(46,139,125,0.28),rgba(29,94,168,0.18)_45%,transparent_75%)] blur-3xl"></div>
      </div>

      <!-- 2. BİZ KİMİZ + 4 ÖZET RAKAM -->
      <section class="container-page relative z-10 py-16 sm:py-20">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-6">
            <div class="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-300/80">Biz Kimiz</div>
            <h2 class="mt-3 font-display font-light text-2xl sm:text-4xl text-white tracking-wide">
              Tasarlıyor, kodluyor ve birlikte üretiyoruz.
            </h2>
            <p class="mt-4 text-sm sm:text-base text-slate-300/85 leading-relaxed max-w-xl">
              {{ site.aciklama }} Disiplinler arası ekiplerimizle yazılım, mekanik ve elektronik alanlarında gerçek mühendislik problemleri üzerine çalışıyoruz.
            </p>
          </div>
          <div class="lg:col-span-6 grid grid-cols-2 gap-4">
            <div v-for="r in ozetRakamlar" :key="r.label" class="aurora-card p-6">
              <div class="font-display font-light text-3xl sm:text-4xl text-white tracking-wider">{{ r.value }}</div>
              <div class="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-cyan-300/75">{{ r.label }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Hafif ışıklı bölüm geçişi -->
      <div class="w-full relative z-10" aria-hidden="true">
        <div class="section-divider overflow-hidden">
          <div class="divider-shimmer" style="animation-delay: 0s"></div>
        </div>
        <div class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-cyan-300/60"></div>
      </div>

      <!-- 3. PROJELERİMİZ -->
      <section class="container-page relative z-10 py-16">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-300/80">Odak Alanları</div>
            <h2 class="mt-2 font-display font-light text-2xl sm:text-3xl text-white tracking-wide">Projelerimiz</h2>
          </div>
          <RouterLink to="/takimlar" class="text-[11px] uppercase tracking-[0.18em] text-cyan-300/90 hover:text-cyan-100 transition">
            Tüm Takımlar ›
          </RouterLink>
        </div>

        <div v-if="publicData.yuklendi && aktifProjeler.length" class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="p in aktifProjeler"
            :key="p.id"
            class="aurora-card p-6 flex flex-col hover:border-cyan-300/45 transition"
          >
            <div class="flex items-center justify-between gap-2 text-[11px]">
              <span class="px-2.5 py-0.5 rounded-[2px] border border-cyan-400/30 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                {{ p.alan }}
              </span>
              <span class="font-mono text-slate-400">{{ p.sezon }}</span>
            </div>
            <h3 class="mt-4 font-display text-lg font-medium text-white tracking-wide">{{ p.ad }}</h3>
            <p class="mt-2 text-sm text-slate-300/80 leading-relaxed flex-1">{{ p.ozet }}</p>
            <div class="mt-5 pt-3 border-t border-cyan-400/10 flex items-center justify-between text-xs text-slate-400">
              <span>Proje kodu: {{ p.kod }}</span>
              <span class="text-cyan-200 font-medium">{{ p.durum }}</span>
            </div>
          </article>
        </div>
        <div v-else-if="publicData.yuklendi" class="aurora-card p-10 text-center text-sm text-slate-400">
          Henüz herkese açık proje eklenmedi.
        </div>
      </section>

      <!-- Hafif ışıklı bölüm geçişi -->
      <div class="w-full relative z-10" aria-hidden="true">
        <div class="section-divider overflow-hidden">
          <div class="divider-shimmer" style="animation-delay: 3s"></div>
        </div>
        <div class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-cyan-300/60"></div>
      </div>

      <!-- 4. YAKLAŞAN ETKİNLİKLER VE SON DUYURULAR -->
      <section class="container-page relative z-10 py-16 grid gap-10 lg:grid-cols-3">
        <div class="lg:col-span-2">
          <div class="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-300/80">Takvim</div>
              <h2 class="mt-2 font-display font-light text-2xl sm:text-3xl text-white tracking-wide">Yaklaşan Etkinlikler</h2>
              <p class="text-xs text-slate-400 mt-1">Yalnızca herkese açık işaretlenen etkinlikler listelenir.</p>
            </div>
            <RouterLink to="/ilerleme" class="text-[11px] uppercase tracking-[0.18em] text-cyan-300/90 hover:text-cyan-100 transition">
              Tüm İlerleme ›
            </RouterLink>
          </div>

          <div v-if="publicData.yuklendi && yaklasanEtkinlikler.length" class="space-y-3">
            <article
              v-for="e in yaklasanEtkinlikler"
              :key="e.id"
              class="aurora-card p-4 flex items-start gap-4 hover:border-cyan-300/45 transition"
            >
              <div class="w-14 shrink-0 rounded-[2px] border border-cyan-400/25 bg-cyan-400/5 py-2 text-center">
                <div class="text-[10px] font-mono text-cyan-300/80">{{ gunAy(e.baslangic).ay }}</div>
                <div class="text-xl font-display font-light text-white leading-tight">{{ gunAy(e.baslangic).gun }}</div>
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2 text-[11px]">
                  <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                    {{ turBul(e.tur)?.ad || e.tur }}
                  </span>
                  <span v-if="e.proje && projeBul(e.proje)" class="px-2 py-0.5 rounded-[2px] bg-white/5 text-slate-300">
                    {{ projeBul(e.proje).ad }}
                  </span>
                </div>
                <h3 class="mt-2 font-display font-medium text-white tracking-wide">{{ e.baslik }}</h3>
                <div class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span>{{ gunAy(e.baslangic).haftaGunu }}, {{ saat(e.baslangic) }}</span>
                  <span v-if="e.yer">{{ e.yer }}</span>
                </div>
              </div>
            </article>
          </div>
          <div v-else-if="publicData.yuklendi" class="aurora-card p-10 text-center text-sm text-slate-400">
            Henüz yaklaşan herkese açık etkinlik yok.
          </div>
        </div>

        <div>
          <div class="flex items-end justify-between gap-4 mb-6">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-300/80">Haberler</div>
              <h2 class="mt-2 font-display font-light text-2xl sm:text-3xl text-white tracking-wide">Son Duyurular</h2>
            </div>
            <RouterLink to="/duyurular" class="text-[11px] uppercase tracking-[0.18em] text-cyan-300/90 hover:text-cyan-100 transition">
              Tümü ›
            </RouterLink>
          </div>

          <div v-if="publicData.yuklendi && sonDuyurular.length" class="space-y-3">
            <template v-for="d in sonDuyurular" :key="d.id">
              <a
                v-if="d.baglanti_url && d.harici"
                :href="d.baglanti_url"
                target="_blank"
                rel="noopener noreferrer"
                class="group aurora-card p-4 block hover:border-cyan-300/60 transition cursor-pointer"
              >
                <div class="flex items-center justify-between gap-2 text-[11px]">
                  <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                    {{ duyuruKategoriBul(d.kategori)?.ad || d.kategori }}
                  </span>
                  <span class="text-slate-400 font-mono">{{ kisaTarih(d.tarih) }}</span>
                </div>
                <h3 class="mt-2.5 font-display font-medium text-white text-sm leading-snug group-hover:text-cyan-100 transition">{{ d.baslik }}</h3>
                <p class="mt-1.5 text-xs text-slate-400 leading-relaxed">{{ d.ozet }}</p>
                <div class="mt-2.5 inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300/90 group-hover:text-cyan-100 transition">
                  <span>{{ d.baglanti_etiket }}</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </a>

              <RouterLink
                v-else-if="d.baglanti_url"
                :to="d.baglanti_url"
                class="group aurora-card p-4 block hover:border-cyan-300/60 transition cursor-pointer"
              >
                <div class="flex items-center justify-between gap-2 text-[11px]">
                  <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                    {{ duyuruKategoriBul(d.kategori)?.ad || d.kategori }}
                  </span>
                  <span class="text-slate-400 font-mono">{{ kisaTarih(d.tarih) }}</span>
                </div>
                <h3 class="mt-2.5 font-display font-medium text-white text-sm leading-snug group-hover:text-cyan-100 transition">{{ d.baslik }}</h3>
                <p class="mt-1.5 text-xs text-slate-400 leading-relaxed">{{ d.ozet }}</p>
                <div class="mt-2.5 inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300/90 group-hover:text-cyan-100 transition">
                  <span>{{ d.baglanti_etiket }}</span>
                  <span aria-hidden="true">›</span>
                </div>
              </RouterLink>

              <article v-else class="aurora-card p-4 hover:border-cyan-300/45 transition">
                <div class="flex items-center justify-between gap-2 text-[11px]">
                  <span class="px-2 py-0.5 rounded-[2px] border border-cyan-400/25 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                    {{ duyuruKategoriBul(d.kategori)?.ad || d.kategori }}
                  </span>
                  <span class="text-slate-400 font-mono">{{ kisaTarih(d.tarih) }}</span>
                </div>
                <h3 class="mt-2.5 font-display font-medium text-white text-sm leading-snug">{{ d.baslik }}</h3>
                <p class="mt-1.5 text-xs text-slate-400 leading-relaxed">{{ d.ozet }}</p>
              </article>
            </template>
          </div>
          <div v-else-if="publicData.yuklendi" class="aurora-card p-10 text-center text-sm text-slate-400">
            Henüz duyuru yok.
          </div>
        </div>
      </section>

      <!-- Hafif ışıklı bölüm geçişi -->
      <div class="w-full relative z-10" aria-hidden="true">
        <div class="section-divider overflow-hidden">
          <div class="divider-shimmer" style="animation-delay: 6s"></div>
        </div>
        <div class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-cyan-300/60"></div>
      </div>

      <!-- 5. ATÖLYEDEN KARELER (MİNİ GALERİ) -->
      <section class="container-page relative z-10 py-16">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-300/80">Galeri</div>
            <h2 class="mt-2 font-display font-light text-2xl sm:text-3xl text-white tracking-wide">Atölyeden Kareler</h2>
          </div>
          <RouterLink to="/galeri" class="text-[11px] uppercase tracking-[0.18em] text-cyan-300/90 hover:text-cyan-100 transition">
            Tüm Galeri ›
          </RouterLink>
        </div>

        <div v-if="publicData.yuklendi && miniGaleri.length" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RouterLink
            v-for="g in miniGaleri"
            :key="g.id"
            to="/galeri"
            class="group aurora-card relative aspect-[4/3] overflow-hidden hover:border-cyan-300/50 transition block"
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
          </RouterLink>
        </div>
        <div v-else-if="publicData.yuklendi" class="aurora-card p-10 text-center text-sm text-slate-400">
          Henüz fotoğraf eklenmedi.
        </div>
      </section>
    </div>
  </div>
</template>
