<template>
  <div class="sociaux">
    <a class="soc" :href="profil.liens.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>
    <a class="soc" :href="profil.liens.github" target="_blank" rel="noopener" aria-label="GitHub">
      <app-icone nom="code" />
    </a>
    <a class="soc" :href="`mailto:${profil.email}`" aria-label="E-mail">
      <app-icone nom="mail" />
    </a>
  </div>
</template>

<script setup>
import AppIcone from './AppIcone.vue'
import { profil } from '@/data/profil'
</script>

<style scoped>
.sociaux {
  display: flex;
  gap: 10px;
}
</style>
