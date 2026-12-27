<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#040A24]">
    <SiteHeader />
    <main class="flex-1 flex flex-col">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>
