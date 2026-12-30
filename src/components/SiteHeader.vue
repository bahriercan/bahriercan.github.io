<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { publicNav } from '../config/site.js'
import { usePublicData } from '../stores/publicData.js'

const route = useRoute()
const { state: publicData } = usePublicData()
const mobileOpen = ref(false)
const scrolled = ref(false)

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})

function handleScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300"
    :class="scrolled ? 'bg-[#040A24]/[0.92] backdrop-blur-md border-cyan-400/10' : 'bg-transparent border-transparent'"
  >
    <div class="container-page h-16 flex items-center justify-between gap-4">
      <RouterLink to="/" class="flex items-center shrink-0">
        <span class="font-display text-white font-normal tracking-[0.16em] uppercase text-sm">
          {{ publicData.site.kulupAdi }}
        </span>
      </RouterLink>

      <!-- Masaüstü menü -->
      <nav class="hidden md:flex items-center gap-1" aria-label="Ana menü">
        <RouterLink
          v-for="item in publicNav"
          :key="item.to"
          :to="item.to"
          class="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition"
          active-class="!text-cyan-200 bg-white/5"
          :exact-active-class="item.to === '/' ? '!text-cyan-200 bg-white/5' : ''"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- Mobil menü düğmesi -->
      <button
        type="button"
        class="md:hidden p-2 rounded-md text-slate-200 hover:bg-white/10 transition"
        aria-label="Menü"
        @click="mobileOpen = !mobileOpen"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </div>

    <!-- Mobil menü -->
    <nav v-if="mobileOpen" class="md:hidden border-t border-cyan-400/15 bg-[#040A24]">
      <div class="container-page py-2 flex flex-col">
        <RouterLink
          v-for="item in publicNav"
          :key="item.to"
          :to="item.to"
          class="px-3 py-2.5 rounded-md text-sm font-medium text-slate-200 hover:bg-white/5"
        >
          {{ item.label }}
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
