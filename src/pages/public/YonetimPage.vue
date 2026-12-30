<script setup>
import PublicPageHero from '../../components/PublicPageHero.vue'

function basHarfler(adSoyad) {
  const parcalar = String(adSoyad || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!parcalar.length) return ''
  if (parcalar.length === 1) return parcalar[0].slice(0, 2).toLocaleUpperCase('tr-TR')
  return (parcalar[0][0] + parcalar[parcalar.length - 1][0]).toLocaleUpperCase('tr-TR')
}

const ustYonetim = [
  { no: '01', adSoyad: 'Emrecan Çakmak', unvan: 'Kulüp Başkanı' },
  { no: '02', adSoyad: 'Ömer Faruk Vural', unvan: 'Kulüp Başkan Yardımcısı' }
]

const yonetimUyeleri = [
  { no: '03', adSoyad: 'Halil İbrahim Karaca', unvan: 'Kulüp İletişim Sorumlusu' },
  { no: '04', adSoyad: 'Nehir Sönmez', unvan: 'Kulüp Yazı İşleri Sorumlusu' },
  { no: '05', adSoyad: 'Sudenur Çil', unvan: 'Kulüp Reklam ve Tanıtım Sorumlusu' },
  { no: '06', adSoyad: 'Nevra Anik', unvan: 'Kulüp Etkinlik Sorumlusu' },
  { no: '07', adSoyad: 'Yalçın Mert Yeten', unvan: 'Kulüp Üniversiteler Arası Kurul Temsilcisi' },
  { no: '08', adSoyad: 'Berat Serçe', unvan: 'Kulüp Halkla İlişkiler Sorumlusu' },
  { no: '09', adSoyad: 'Kemal Ege İbşir', unvan: 'Kulüp Disiplin Sorumlusu' },
  { no: '10', adSoyad: 'Bahri Ercan', unvan: 'Kulüp Bilgi İşlem Sorumlusu' }
]
</script>

<template>
  <div class="aurora-surface text-slate-200 relative overflow-hidden flex-1">
    <div class="aurora-grain" aria-hidden="true"></div>
    <PublicPageHero
      eyebrow="Yönetim Kurulu"
      title="Kulüp Yönetici Kadromuz"
      description="GAÜ Teknoloji Kulübü'nün organizasyon, iletişim, etkinlik ve teknik süreçlerini yürüten yönetim ekibi."
    />

    <section class="container-page relative z-10 py-14 space-y-12">
      <!-- Üst Yönetim: Başkan ve Başkan Yardımcısı -->
      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="kisi in ustYonetim"
          :key="kisi.no"
          class="aurora-card border-cyan-400/30 p-6 sm:p-7 flex items-center gap-5 hover:border-cyan-300/55 transition"
        >
          <div class="w-16 h-16 shrink-0 rounded-full border border-cyan-300/45 bg-cyan-400/10 grid place-items-center font-display text-lg font-medium text-cyan-100 shadow-[0_0_24px_rgba(56,189,248,0.16)]">
            {{ basHarfler(kisi.adSoyad) }}
          </div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2.5 text-[11px]">
              <span class="font-mono tracking-[0.18em] text-cyan-300/75">{{ kisi.no }}</span>
              <span class="px-2.5 py-0.5 rounded-[2px] border border-cyan-400/30 bg-cyan-400/10 text-cyan-200 uppercase tracking-wider">
                {{ kisi.unvan }}
              </span>
            </div>
            <h2 class="mt-2.5 font-display font-medium text-xl sm:text-2xl text-white tracking-wide">
              {{ kisi.adSoyad }}
            </h2>
          </div>
        </article>
      </div>

      <!-- İnce Ayırıcı Çizgi -->
      <div class="w-full relative" aria-hidden="true">
        <div class="section-divider overflow-hidden">
          <div class="divider-shimmer"></div>
        </div>
        <div class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-cyan-300/60"></div>
      </div>

      <!-- Yönetim Kurulu Üyeleri -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="kisi in yonetimUyeleri"
          :key="kisi.no"
          class="aurora-card p-6 flex flex-col justify-between gap-5 hover:border-cyan-300/45 transition"
        >
          <div class="flex items-center justify-between gap-3">
            <span class="font-mono text-[11px] tracking-[0.18em] text-cyan-300/65">{{ kisi.no }}</span>
            <div class="w-11 h-11 rounded-full border border-cyan-400/30 bg-cyan-400/10 grid place-items-center font-display text-sm font-medium text-cyan-100">
              {{ basHarfler(kisi.adSoyad) }}
            </div>
          </div>

          <div>
            <h3 class="font-display font-medium text-lg text-white tracking-wide leading-snug">
              {{ kisi.adSoyad }}
            </h3>
            <p class="mt-2 text-xs text-cyan-200/90 leading-relaxed">
              {{ kisi.unvan }}
            </p>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
