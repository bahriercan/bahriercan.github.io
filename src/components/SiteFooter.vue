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
          <li v-if="publicData.site.sosyal.github">
            <a :href="publicData.site.sosyal.github" target="_blank" rel="noopener" class="inline-flex items-center gap-2 hover:text-white transition">
              <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>
          </li>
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
