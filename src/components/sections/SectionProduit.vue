<template>
  <section id="produit" aria-labelledby="h-prod" class="produit">
    <div class="wrap">
      <div class="g12 m-gap entete">
        <div class="t-full colonne">
          <span class="eyebrow">Au-delà du code</span>
          <h2 id="h-prod" class="serif titre">Au-delà du code, penser <span class="vi italique">produit.</span></h2>
        </div>
        <p class="t-full texte intro">{{ produit.introduction }}</p>
      </div>

      <div class="g12 m-gap piliers">
        <article
          v-for="(p, i) in produit.piliers"
          :key="p.titre"
          class="t-full pilier"
          :class="[`p${i + 1}`, i === produit.piliers.length - 1 ? 'fort' : 'carte']"
        >
          <span class="serif numero">{{ p.numero }}</span>
          <h3>{{ p.titre }}</h3>
          <p>{{ p.texte }}</p>
        </article>
      </div>

      <div class="carte certification">
        <div class="badge">
          <img :src="imgBadge" alt="Badge PSPO I">
          <div class="pile">
            <span class="eyebrow">Certification professionnelle</span>
            <h3 class="serif">{{ produit.certification.titre }}</h3>
            <span class="mute">{{ produit.certification.detail }}</span>
          </div>
        </div>
        <p class="description">{{ produit.certification.description }}</p>
        <div class="verifier">
          <a class="btn" :href="profil.liens.certification" target="_blank" rel="noopener">
            Vérifier la certification <app-icone nom="fleche-diag" :taille="16" />
          </a>
          <span class="mute">Vérifiable sur scrum.org</span>
        </div>
      </div>
    </div>

    <div class="bandeau-sombre approche">
      <div class="wrap">
        <div class="g12 m-gap approche-grille">
          <div class="t-full colonne approche-titre">
            <span class="eyebrow">Ma démarche</span>
            <h2 class="serif">Mon approche</h2>
          </div>
          <ol class="t-full etapes">
            <li v-for="(e, i) in produit.approche" :key="e[0]">
              <span class="serif">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ e[0] }}<br>{{ e[1] }}</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppIcone from '@/components/ui/AppIcone.vue'
import imgBadge from '@/assets/images/badge-pspo.svg'
import { produit } from '@/data/produit'
import { profil } from '@/data/profil'
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.produit { padding: 110px 0 0; }

.entete {
  row-gap: 24px;
  align-items: end;
}

.colonne {
  grid-column: 1 / 8;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.titre {
  margin: 0;
  font-size: clamp(42px, 4.6vw, 68px);
  line-height: 1;
}

.intro { grid-column: 8 / 13; }

.piliers {
  margin-top: 56px;
  row-gap: 20px;
  align-items: start;
}

.pilier {
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  h3 {
    margin: 0;
    font-size: 22px;
    letter-spacing: .08em;
    font-weight: 700;
  }

  p {
    margin: 0;
    font-size: 15px;
    line-height: 1.6;
    color: $texte-2;
  }

  &.p1 { grid-column: 1 / 5; }
  &.p2 { grid-column: 5 / 9; margin-top: 40px; }
  &.p3 { grid-column: 9 / 13; margin-top: 80px; }

  &.fort {
    background: $violet-ink;
    color: #FFFFFF;
    border-radius: 20px;

    .numero { color: #DCD2FF; }
    p { color: #F1EDFF; }
  }
}

.numero {
  font-size: 44px;
  line-height: 1;
  color: $violet;
}

.certification {
  margin-top: 56px;
  padding: 36px 40px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 32px;
  align-items: center;
}

.badge {
  display: flex;
  gap: 22px;
  align-items: center;

  img {
    width: 112px;
    height: 112px;
    flex-shrink: 0;
  }

  h3 {
    margin: 0;
    font-size: 28px;
    line-height: 1.1;
  }

  .mute { font-size: 14px; }
}

.pile {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.description {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: $texte-2;
}

.verifier {
  display: flex;
  flex-direction: column;
  gap: 10px;

  .mute {
    font-size: 12px;
    text-align: center;
  }
}

.approche { margin-top: 96px; }

.approche .wrap {
  padding-top: 64px;
  padding-bottom: 64px;
}

.approche-grille {
  row-gap: 32px;
  align-items: center;
}

.approche-titre {
  grid-column: 1 / 4;
  gap: 12px;

  .eyebrow { color: $lavande-claire; }

  h2 {
    margin: 0;
    font-size: 44px;
    line-height: 1;
  }
}

.etapes {
  grid-column: 4 / 13;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr));
  gap: 24px;

  li {
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 16px;
    line-height: 1.4;
  }

  .serif {
    font-size: 34px;
    color: $lavande-claire;
  }
}
</style>
