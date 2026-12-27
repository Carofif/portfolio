<template>
  <section class="bandeau-sombre">
    <div class="wrap contenu">
      <h2 class="serif">Un projet à transformer en <span class="italique accent">solution ?</span></h2>
      <router-link class="btn btn-l" :to="{ name: 'accueil', hash: '#contact' }">Parlons-en →</router-link>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.contenu {
  padding-top: 64px;
  padding-bottom: 64px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

h2 {
  margin: 0;
  font-size: clamp(32px, 3.6vw, 48px);
  line-height: 1.05;
}

.accent { color: $lavande-claire; }
</style>
