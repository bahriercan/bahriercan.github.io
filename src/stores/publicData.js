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
            .select('id, kategori_slug, baslik, ozet, tarih')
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
          kategori: announcement.kategori_slug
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
