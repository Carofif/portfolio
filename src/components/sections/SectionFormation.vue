<template>
  <section id="formation" aria-labelledby="h-form" class="formation">
    <div class="wrap">
      <span class="eyebrow">Formation &amp; certifications</span>
      <h2 id="h-form" class="serif titre">Diplômes, certification et apprentissages</h2>
      <div class="cartes">
        <article
          v-for="f in formations"
          :key="f.titre"
          class="carte element"
          :class="{ certif: f.verifiable }"
        >
          <span class="chip categorie" :class="{ neutre: !f.verifiable }">{{ f.categorie }}</span>
          <h3 class="serif">{{ f.titre }} <span v-if="f.sigle" class="vi">({{ f.sigle }})</span></h3>
          <span class="mute">{{ f.detail }}</span>
          <p v-if="f.texte">{{ f.texte }}</p>
          <a v-if="f.verifiable" :href="profil.liens.certification" target="_blank" rel="noopener" class="lien-fleche">Vérifier la certification ↗</a>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { formations } from '@/data/parcours'
import { profil } from '@/data/profil'
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.formation { padding: 96px 0 40px; }

.titre {
  margin: 16px 0 0;
  font-size: clamp(32px, 3vw, 44px);
  line-height: 1.1;
}

.cartes {
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 20px;
}

.element {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  &.certif { border: 1.5px solid $lavande-2; }

  h3 {
    margin: 6px 0 0;
    font-size: 26px;
    line-height: 1.15;
  }

  .mute { font-size: 14px; }

  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.6;
    color: $texte-2;
  }
}

.categorie {
  align-self: flex-start;

  &.neutre {
    background: #F1EFF5;
    color: $texte-3;
  }
}
</style>
