import { reactive } from 'vue'
import { supabase } from '../lib/supabase.js'
import { site as defaultSite } from '../config/site.js'

const state = reactive({
  yukleniyor: false,
  yuklendi: false,
  hata: '',
  etkinlikTurleri: [],
  etkinlikler: [],
  duyurular: [],
  duyuruKategorileri: [],
  projeler: [],
  galeri: [],
  site: {
    ...defaultSite,
    sosyal: { ...defaultSite.sosyal }
  }
})

let yuklemePromise = null

function assertSuccess(result) {
  if (result.error) throw new Error(result.error.message)
  return result.data
}

function duyuruBaglantiCoz(icerikMd) {
  const ham = (icerikMd || '').trim()
  if (!ham) return { baglanti_url: '', baglanti_etiket: '', harici: false }

  let url = ''
  let etiket = ''

  if (ham.startsWith('{')) {
    try {
      const parsed = JSON.parse(ham)
      if (parsed && typeof parsed.url === 'string') {
        url = parsed.url.trim()
        etiket = (parsed.etiket || '').trim()
      }
    } catch {
      // düz metin olarak devam et
    }
  } else if (/^(https?:\/\/|mailto:|\/)/i.test(ham)) {
    url = ham
  }

  if (!url || /^(javascript|data|vbscript):/i.test(url)) {
    return { baglanti_url: '', baglanti_etiket: '', harici: false }
  }

  const harici = /^(https?:\/\/|mailto:)/i.test(url)
  if (!etiket) {
    const lower = url.toLowerCase()
    if (lower.includes('instagram.com')) etiket = "Instagram'da Görüntüle"
    else if (lower.includes('github.com')) etiket = "GitHub'da İncele"
    else if (lower.includes('youtube.com') || lower.includes('youtu.be')) etiket = 'Videoyu İzle'
    else if (lower.includes('linkedin.com')) etiket = "LinkedIn'de Gör"
    else if (lower.includes('forms.gle') || lower.includes('docs.google.com/forms')) etiket = 'Forma Git'
    else if (lower.includes('teknofest.org')) etiket = 'TEKNOFEST Sayfası'
    else etiket = 'Bağlantıya Git'
  }

  return { baglanti_url: url, baglanti_etiket: etiket, harici }
}

function kategoriBul(kategoriler, slug) {
  return kategoriler.find((kategori) => kategori.id === slug) || { ad: slug }
}

export function usePublicData() {
  function turBul(slug) {
    return kategoriBul(state.etkinlikTurleri, slug)
  }

  function projeBul(id) {
    return state.projeler.find((proje) => proje.id === id)
  }

  function duyuruKategoriBul(slug) {
    return kategoriBul(state.duyuruKategorileri, slug)
  }

  function yukle() {
    if (state.yuklendi) return Promise.resolve()
    if (yuklemePromise) return yuklemePromise

    yuklemePromise = (async () => {
      state.yukleniyor = true
      state.hata = ''

      try {
        const [
          kategoriResult,
          projeResult,
          etkinlikResult,
          duyuruResult,
          galeriResult,
          ayarResult
        ] = await Promise.all([
          supabase
            .from('categories')
            .select('kapsam, slug, ad, renk, sira, arsiv')
            .in('kapsam', ['etkinlik', 'duyuru'])
            .order('sira', { ascending: true }),
          supabase
            .from('projects')
            .select('id, kod, slug, ad, alan, sezon, durum, renk, ozet')
            .eq('public', true)
            .order('created_at', { ascending: false }),
          supabase
            .from('events')
            .select('id, project_id, tur_slug, baslik, baslangic, bitis, yer, gorunurluk, durum, public_ozet, katilimci_sayisi')
            .eq('gorunurluk', 'herkese_acik')
            .order('baslangic', { ascending: false }),
          supabase
            .from('announcements')
            .select('id, kategori_slug, baslik, ozet, icerik_md, tarih')
            .eq('public', true)
            .order('tarih', { ascending: false }),
          supabase
            .from('gallery')
            .select('id, baslik, tarih, gorsel_url')
            .eq('public', true)
            .order('tarih', { ascending: false }),
          supabase
            .from('site_settings')
            .select('deger')
            .eq('anahtar', 'genel')
            .maybeSingle()
        ])

        const categories = assertSuccess(kategoriResult) || []
        state.etkinlikTurleri = categories
          .filter((category) => category.kapsam === 'etkinlik' && !category.arsiv)
          .map((category) => ({ ...category, id: category.slug }))
        state.duyuruKategorileri = categories
          .filter((category) => category.kapsam === 'duyuru' && !category.arsiv)
          .map((category) => ({ ...category, id: category.slug }))

        state.projeler = assertSuccess(projeResult) || []
        state.etkinlikler = (assertSuccess(etkinlikResult) || []).map((event) => ({
          ...event,
          proje: event.project_id,
          tur: event.tur_slug
        }))
        state.duyurular = (assertSuccess(duyuruResult) || []).map((announcement) => ({
          ...announcement,
          kategori: announcement.kategori_slug,
          ...duyuruBaglantiCoz(announcement.icerik_md)
        }))
        state.galeri = (assertSuccess(galeriResult) || []).map((item) => ({
          ...item,
          gorsel: item.gorsel_url
        }))

        const settings = assertSuccess(ayarResult)?.deger
        if (settings) {
          state.site = {
            ...defaultSite,
            ...settings,
            sosyal: { ...defaultSite.sosyal, ...(settings.sosyal || {}) }
          }
        }

        state.yuklendi = true
      } catch (error) {
        state.hata = error instanceof Error ? error.message : 'Site içeriği yüklenemedi.'
      } finally {
        state.yukleniyor = false
        yuklemePromise = null
      }
    })()

    return yuklemePromise
  }

  return {
    state,
    turBul,
    projeBul,
    duyuruKategoriBul,
    yukle
  }
}
