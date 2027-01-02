<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { publicNav } from '../config/site.js'
import { usePublicData } from '../stores/publicData.js'

const route = useRoute()
const { state: publicData } = usePublicData()
const isDark = computed(() => !!route.meta.publicDark)
const year = new Date().getFullYear()
</script>

<template>
  <footer
    class="text-slate-300 border-t"
    :class="isDark ? 'bg-[#03081C] border-cyan-400/15' : 'bg-navy border-slate-800 mt-16'"
  >
    <div class="container-page py-10 grid gap-8 md:grid-cols-3 text-sm">
      <div>
        <div
          class="font-display font-bold text-white"
          :class="isDark ? 'tracking-[0.16em] uppercase font-normal' : ''"
        >
          {{ publicData.site.kulupAdi }}
        </div>
        <p class="mt-2 text-slate-400 max-w-sm">{{ publicData.site.slogan }}</p>
      </div>
      <div>
        <div class="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">Sayfalar</div>
        <ul class="grid grid-cols-2 gap-1.5">
          <li v-for="item in publicNav" :key="item.to">
            <RouterLink :to="item.to" class="hover:text-white transition">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </div>
      <div>
        <div class="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">İletişim</div>
        <ul class="space-y-2">
          <li v-if="publicData.site.sosyal.instagram">
            <a :href="publicData.site.sosyal.instagram" target="_blank" rel="noopener" class="inline-flex items-center gap-2 hover:text-white transition">
              <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram</span>
            </a>
          </li>
          <li v-if="publicData.site.sosyal.eposta">
            <a :href="'mailto:' + publicData.site.sosyal.eposta" class="inline-flex items-center gap-2 hover:text-white transition">
              <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              <span>{{ publicData.site.sosyal.eposta }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t" :class="isDark ? 'border-cyan-400/10' : 'border-slate-800'">
      <div class="container-page py-4 text-xs text-slate-500">© {{ year }} {{ publicData.site.kulupAdi }}</div>
    </div>
  </footer>
</template>
