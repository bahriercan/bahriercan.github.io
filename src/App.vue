<script setup>
import { onMounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { usePublicData } from './stores/publicData.js'

const { state: publicData, yukle } = usePublicData()

onMounted(yukle)
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#040A24]">
    <SiteHeader />
    <main class="flex-1 flex flex-col">
      <div
        v-if="publicData.yukleniyor || publicData.hata"
        class="container-page pt-20 relative z-20"
      >
        <div
          v-if="publicData.yukleniyor"
          class="rounded border border-cyan-400/20 bg-[#07102E]/90 px-4 py-3 text-sm text-slate-300"
          role="status"
        >
          Site içeriği yükleniyor…
        </div>
        <div
          v-else
          class="rounded border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100"
          role="alert"
        >
          <span>Site içeriği yüklenemedi: {{ publicData.hata }}</span>
          <button type="button" class="ml-3 underline underline-offset-2" @click="yukle">
            Tekrar dene
          </button>
        </div>
      </div>
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>
