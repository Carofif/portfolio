<template>
  <div class="page">
    <app-entete />
    <main>
      <section-hero />
      <section-a-propos />
      <section-competences />
      <section-produit />
      <section-projets />
      <section-parcours />
      <section-formation />
      <section-contact />
    </main>
    <app-pied complet />
  </div>
</template>

<script setup>
import AppEntete from '@/components/layout/AppEntete.vue'
import AppPied from '@/components/layout/AppPied.vue'
import SectionHero from '@/components/sections/SectionHero.vue'
import SectionAPropos from '@/components/sections/SectionAPropos.vue'
import SectionCompetences from '@/components/sections/SectionCompetences.vue'
import SectionProduit from '@/components/sections/SectionProduit.vue'
import SectionProjets from '@/components/sections/SectionProjets.vue'
import SectionParcours from '@/components/sections/SectionParcours.vue'
import SectionFormation from '@/components/sections/SectionFormation.vue'
import SectionContact from '@/components/sections/SectionContact.vue'
</script>

<style scoped>
.page { overflow-x: clip; }
</style>
