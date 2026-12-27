<template>
  <div class="page">
    <div class="halo" aria-hidden="true" />
    <entete-secondaire :retour="{ name: 'accueil' }" libelle-retour="Retour à l’accueil" />

    <main>
      <section aria-labelledby="h-all" class="intro">
        <div class="wrap pile">
          <span class="eyebrow">Mes réalisations · {{ projets.length }} projets</span>
          <h1 id="h-all" class="serif titre">Tous mes <span class="vi italique">projets.</span></h1>
          <p class="texte chapo">Des projets menés en entreprise, au contact des équipes métier : applications de gestion, tableaux de bord, intégrations et outils internes. Pour chacun, le besoin de départ et ce que j’y ai fait.</p>
          <div role="group" aria-label="Filtrer par domaine" class="filtres">
            <button
              v-for="d in domainesProjets"
              :key="d.cle"
              type="button"
              class="filtre"
              :class="{ actif: domaine === d.cle }"
              :aria-pressed="domaine === d.cle ? 'true' : 'false'"
              @click="domaine = d.cle"
            >{{ d.libelle }}</button>
          </div>
        </div>
      </section>

      <section aria-label="Liste des projets" class="liste">
        <div class="wrap">
          <div class="grille">
            <carte-projet v-for="p in filtres" :key="p.slug" :projet="p" />
          </div>
          <p v-if="!filtres.length" class="vide">Aucun projet dans ce domaine pour le moment.</p>
        </div>
      </section>

      <bandeau-contact />
    </main>

    <app-pied />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import AppPied from '@/components/layout/AppPied.vue'
import EnteteSecondaire from '@/components/layout/EnteteSecondaire.vue'
import BandeauContact from '@/components/ui/BandeauContact.vue'
import CarteProjet from '@/components/ui/CarteProjet.vue'
import { domainesProjets, projets } from '@/data/projets'

const domaine = ref('all')

const filtres = computed(() => projets.filter(p => domaine.value === 'all' || p.categories.includes(domaine.value)))
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.page {
  min-height: 100vh;
  position: relative;
  overflow-x: clip;
}

.halo {
  position: absolute;
  right: -180px;
  top: -240px;
  width: 720px;
  height: 720px;
  border-radius: 50%;
  background: $lavande;
  pointer-events: none;
}

.intro {
  position: relative;
  padding: 48px 0 32px;
}

.pile {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.titre {
  margin: 0;
  font-size: clamp(44px, 5.4vw, 80px);
  line-height: 1;
  max-width: 16ch;
}

.chapo {
  font-size: 18px;
  line-height: 1.6;
  max-width: 60ch;
}

.filtres { margin-top: 8px; }

.liste {
  position: relative;
  padding: 16px 0 110px;
}

.grille {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(400px, 100%), 1fr));
  gap: 24px;
  align-items: stretch;
}

.vide {
  margin: 24px 0 0;
  font-size: 16px;
  color: $muet;
}
</style>
