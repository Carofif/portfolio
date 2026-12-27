<template>
  <span class="logo">{{ profil.prenom }} <span class="nom" :class="{ clair }">{{ profil.nom }}</span></span>
</template>

<script setup>
import { profil } from '@/data/profil'

defineProps({
  clair: { type: Boolean, default: false }
})
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.logo {
  font-weight: 600;
  letter-spacing: -.01em;
}

.nom {
  font-weight: 700;
  color: $violet;

  &.clair { color: $lavande-claire; }
}
</style>
