// Tanıtım sitesi ayarları. Supabase bağlandığında `site_settings` tablosundan gelecek.
export const site = {
  kulupAdi: 'GAÜ Teknoloji Kulübü',
  kisaAd: 'GAÜ',
  slogan: 'Okulumuzun teknoloji kulübü ve TEKNOFEST takımı',
  aciklama:
    'Birlikte tasarlıyor, kodluyor ve üretiyoruz. TEKNOFEST yolculuğumuzu, toplantılarımızı ve çalışmalarımızı burada takip edebilirsiniz.',
  sosyal: {
    github: 'https://github.com/bahriercan',
    instagram: 'https://instagram.com/gauteknolojikulubu',
    eposta: 'gauteknolojikulubu@gmail.com'
  }
}

export const publicNav = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/takimlar', label: 'Takımlar' },
  { to: '/ilerleme', label: 'İlerleme' },
  { to: '/duyurular', label: 'Duyurular' },
  { to: '/galeri', label: 'Galeri' }
]
