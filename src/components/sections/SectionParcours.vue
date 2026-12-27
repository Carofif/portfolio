<template>
  <section id="parcours" aria-labelledby="h-parc" class="parcours">
    <div class="wrap">
      <div class="g12 m-gap grille">
        <div class="t-full colonne">
          <span class="eyebrow">Mon parcours</span>
          <h2 id="h-parc" class="serif titre-section">Une évolution vers plus d’<span class="vi italique">impact.</span></h2>
          <ul class="legende">
            <li v-for="l in legendeParcours" :key="l.type"><span class="marqueur" :class="l.type" aria-hidden="true" />{{ l.libelle }}</li>
          </ul>
          <a class="btn btn-o cv" :href="profil.liens.linkedin" target="_blank" rel="noopener">
            Voir mon profil LinkedIn <app-icone nom="fleche" :taille="16" />
          </a>
        </div>
        <ol class="t-full frise">
          <li
            v-for="etape in parcours"
            :key="etape.titre"
            class="etape"
            :class="{ mise: etape.type === 'certification' }"
          >
            <span class="quand">{{ etape.periode }}</span>
            <span class="marqueur" :class="etape.type" aria-hidden="true" />
            <div class="quoi">
              <strong>{{ etape.titre }}</strong>
              <span>{{ etape.texte }}</span>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppIcone from '@/components/ui/AppIcone.vue'
import { legendeParcours, parcours } from '@/data/parcours'
import { profil } from '@/data/profil'
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.parcours {
  padding: 110px 0;
  background: #FFFFFF;
}

.grille {
  row-gap: 40px;
  align-items: start;
}

.colonne {
  grid-column: 1 / 5;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.legende {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: $texte-2;

  li {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .marqueur { margin: 0; }
}

.cv {
  align-self: flex-start;
  margin-top: 8px;
}

.marqueur {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;

  &.experience { background: $nuit; }

  &.formation {
    border: 2px solid $violet;
    background: #FFFFFF;
  }

  &.certification {
    border-radius: 3px;
    background: $violet;
    transform: rotate(45deg);
  }
}

.frise {
  grid-column: 6 / 13;
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;

  &::before {
    content: '';
    position: absolute;
    left: 193px;
    top: 10px;
    bottom: 10px;
    width: 2px;
    background: $bordure-2;
  }
}

.etape {
  display: grid;
  grid-template-columns: 160px 28px minmax(0, 1fr);
  column-gap: 20px;
  padding: 18px 18px 18px 0;
  position: relative;

  &.mise {
    background: $lavande;
    border-radius: 16px;

    .quand {
      font-weight: 700;
      color: $violet-ink;
    }
  }

  .marqueur {
    width: 14px;
    height: 14px;
    margin: 6px 0 0 6px;
    position: relative;
    z-index: 1;
  }
}

.quand {
  font-size: 14px;
  font-weight: 600;
  padding-left: 18px;
}

.quoi {
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong { font-size: 16px; }

  span {
    font-size: 14px;
    color: $muet;
  }
}

@media (max-width: $bp-mobile) {
  .frise::before { display: none; }

  .etape {
    grid-template-columns: 28px minmax(0, 1fr);
    row-gap: 4px;
  }

  .quand {
    grid-column: 2;
    order: -1;
    padding-left: 0;
  }

  .marqueur { grid-row: 1 / span 2; }
}
</style>
