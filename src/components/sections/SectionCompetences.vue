<template>
  <section id="competences" aria-labelledby="h-skills" class="competences">
    <div class="wrap">
      <div class="g12 m-gap grille">
        <div class="t-full colonne">
          <span class="eyebrow">Mes compétences</span>
          <h2 id="h-skills" class="serif titre-section">Une expertise technique au service du <span class="vi italique">produit.</span></h2>
          <div role="group" aria-label="Filtrer les compétences" class="filtres ecran-seul">
            <button
              v-for="f in filtres"
              :key="f.cle"
              type="button"
              class="filtre"
              :class="{ actif: filtre === f.cle }"
              :aria-pressed="filtre === f.cle ? 'true' : 'false'"
              @click="filtre = f.cle"
            >{{ f.libelle }}</button>
          </div>
          <ul class="liste">
            <li v-for="c in visibles" :key="c.cle">
              <span class="ico"><app-icone :nom="c.icone" :taille="22" :trait="1.6" /></span>
              <span class="pile"><strong>{{ c.libelle }}</strong><span class="mute">{{ c.detail }}</span></span>
            </li>
          </ul>
        </div>
        <div class="t-full visuel ecran-seul">
          <div class="ecran">
            <img :src="imgCode" alt="Illustration d’un écran affichant du code">
          </div>
          <div class="equation">
            <span class="serif">Technologie<br>+ Compréhension métier<br>= <span class="italique resultat">Meilleures solutions</span></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import AppIcone from '@/components/ui/AppIcone.vue'
import imgCode from '@/assets/images/illustration-code.svg'
import { competences } from '@/data/competences'

const filtres = [{ cle: 'all', libelle: 'Tout' }, ...competences.map(c => ({ cle: c.cle, libelle: c.libelle }))]
const filtre = ref('all')

const visibles = computed(() => competences.filter(c => filtre.value === 'all' || c.cle === filtre.value))
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.competences {
  padding: 110px 0;
  background: #FFFFFF;
}

.grille {
  row-gap: 40px;
  align-items: start;
}

.colonne {
  grid-column: 1 / 7;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.liste {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;

  li {
    display: flex;
    gap: 16px;
    padding: 16px 0;

    & + li { border-top: 1px solid $separateur; }
  }

  strong { font-size: 16px; }

  .mute {
    font-size: 14px;
    line-height: 1.5;
  }
}

.pile {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.visuel {
  grid-column: 7 / 13;
  position: relative;
  padding-bottom: 56px;
}

.ecran {
  aspect-ratio: 5 / 4;
  border-radius: 24px;
  background: $nuit;
  position: relative;
  overflow: hidden;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.equation {
  position: absolute;
  left: -32px;
  bottom: 0;
  background: $nuit;
  color: #FFFFFF;
  border-radius: 20px;
  padding: 26px 30px;
  box-shadow: 0 24px 50px -20px rgba(20, 18, 58, .5);
  border: 1px solid rgba(255, 255, 255, .08);

  .serif {
    font-size: 24px;
    line-height: 1.35;
    display: block;
  }
}

.resultat { color: $lavande-claire; }

@media (max-width: $bp-tablette) {
  .equation { left: 16px; }
}
</style>
