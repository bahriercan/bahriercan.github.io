<template>
  <div class="aurora-surface text-slate-200 relative overflow-hidden flex-1 flex items-center justify-center pt-24 pb-16 px-4">
    <div class="aurora-grain" aria-hidden="true"></div>
    <div class="aurora-card max-w-md w-full p-10 text-center relative z-10">
      <div class="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/80">404</div>
      <h1 class="mt-2 font-display font-light text-2xl text-white tracking-wide">Sayfa bulunamadı</h1>
      <p class="mt-2 text-sm text-slate-400">Aradığın sayfa taşınmış veya hiç var olmamış olabilir.</p>
      <div class="mt-6 flex justify-center">
        <RouterLink to="/" class="aurora-btn">
          <span>Ana Sayfaya Dön</span>
          <span aria-hidden="true">›</span>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
