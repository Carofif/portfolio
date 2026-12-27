<template>
  <footer class="pied">
    <div class="wrap contenu">
      <logo-nom clair class="logo" />
      <span class="mention">© {{ annee }} · {{ profil.titre }} · {{ profil.certification }}</span>
      <nav v-if="complet" aria-label="Pied de page" class="liens">
        <a href="#" @click.prevent="imprimer">Version imprimable</a>
        <router-link :to="{ name: 'accueil', hash: '#contact' }">Contact</router-link>
        <a href="#" @click.prevent="haut">Haut de page ↑</a>
      </nav>
    </div>
  </footer>
</template>

<script setup>
import LogoNom from './LogoNom.vue'
import { profil } from '@/data/profil'

defineProps({
  complet: { type: Boolean, default: false }
})

const annee = new Date().getFullYear()

function imprimer () {
  window.print()
}

function haut () {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.pied {
  background: $nuit;
  color: #FFFFFF;
  padding: 28px 0;
}

.contenu {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.logo { font-size: 18px; }

.mention {
  font-size: 13px;
  color: #C9C3E6;
}

.liens {
  display: flex;
  gap: 20px;

  a {
    color: #FFFFFF;
    font-size: 13px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;

    &:hover { color: $lavande-claire; }
  }
}
</style>
