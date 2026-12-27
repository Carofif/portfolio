<template>
  <header class="entete">
    <div class="wrap barre">
      <router-link :to="retour" class="retour">← {{ libelleRetour }}</router-link>
      <router-link :to="{ name: 'accueil' }" class="marque"><logo-nom /></router-link>
      <router-link class="btn btn-s" :to="{ name: 'accueil', hash: '#contact' }">Me contacter</router-link>
    </div>
  </header>
</template>

<script setup>
import LogoNom from './LogoNom.vue'

defineProps({
  retour: { type: [String, Object], required: true },
  libelleRetour: { type: String, required: true }
})
</script>

<style lang="scss" scoped>
.entete { position: relative; z-index: 2; }

.barre {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 84px;
  flex-wrap: wrap;
}

.retour {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
}

.marque {
  font-size: 20px;
  text-decoration: none;
}

@media (max-width: 600px) {
  .marque { display: none; }
}
</style>
