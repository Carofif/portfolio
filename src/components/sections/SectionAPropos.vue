<template>
  <section id="apropos" aria-labelledby="h-about" class="apropos">
    <div class="wrap">
      <div class="g12 m-gap haut">
        <div class="t-full colonne">
          <span class="eyebrow">À propos</span>
          <h2 id="h-about" class="serif titre-section">Un parcours guidé par la curiosité et l’envie d’avoir un <span class="vi italique">impact.</span></h2>
          <p v-for="(p, i) in paragraphes" :key="i" class="texte">
            <strong v-if="p.fort">{{ p.texte }}</strong>
            <template v-else>{{ p.texte }}</template>
          </p>
          <a href="/#parcours" class="lien-fleche" @click.prevent="allerA('parcours')">
            En savoir plus <app-icone nom="fleche" :taille="16" />
          </a>
        </div>
        <div class="t-full illustration">
          <img :src="imgPoste" alt="Illustration d’un poste de travail avec ordinateur et plante" class="image">
          <ul class="carte qualites">
            <li v-for="q in profil.qualites" :key="q.titre">
              <span class="ico"><app-icone :nom="q.icone" :taille="22" :trait="1.6" /></span>
              <span class="pile"><strong>{{ q.titre }}</strong><span class="mute">{{ q.texte }}</span></span>
            </li>
          </ul>
        </div>
      </div>

      <div class="g12 m-gap bas">
        <figure class="t-full citation">
          <span class="serif vi guillemet" aria-hidden="true">“</span>
          <blockquote class="serif">{{ profil.citation }}</blockquote>
          <figcaption class="script">{{ profil.prenom }}</figcaption>
        </figure>
        <div class="t-full apprendre ecran-seul">
          <img :src="imgApprendre" alt="" class="fond">
          <span class="serif etiquette">Toujours apprendre,<br>toujours évoluer.</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppIcone from '@/components/ui/AppIcone.vue'
import imgPoste from '@/assets/images/illustration-poste-travail.svg'
import imgApprendre from '@/assets/images/illustration-apprendre.svg'
import { profil } from '@/data/profil'
import { useNavigationSection } from '@/composables/useNavigationSection'

const { allerA } = useNavigationSection()

const paragraphes = profil.aPropos.map(p => {
  const fort = /^\*\*.*\*\*$/.test(p)
  return { fort, texte: fort ? p.slice(2, -2) : p }
})
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.apropos { padding: 110px 0; }

.haut {
  row-gap: 40px;
  align-items: center;
}

.colonne {
  grid-column: 1 / 6;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.illustration {
  grid-column: 7 / 13;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  align-items: center;
}

.image {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 24px;
}

.qualites {
  list-style: none;
  margin: 0 0 0 -40px;
  padding: 10px 22px;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;

  li {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    padding: 16px 0;

    & + li { border-top: 1px solid $separateur; }
  }

  strong { font-size: 15px; }
  .mute { font-size: 13px; }
}

.pile {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bas {
  margin-top: 56px;
  row-gap: 24px;
}

.citation {
  grid-column: 1 / 8;
  margin: 0;
  background: $lavande;
  border-radius: 24px;
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  blockquote {
    margin: 0;
    font-size: clamp(24px, 2.2vw, 32px);
    line-height: 1.3;
    font-style: italic;
  }

  figcaption {
    align-self: flex-end;
    font-size: 54px;
    line-height: 1;
    color: $nuit;
  }
}

.guillemet {
  font-size: 72px;
  line-height: .6;
  height: 30px;
}

.apprendre {
  grid-column: 8 / 13;
  border-radius: 24px;
  min-height: 240px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 20px;
}

.fond {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.etiquette {
  position: relative;
  background: $nuit;
  color: #FFFFFF;
  border-radius: 16px;
  padding: 18px 22px;
  font-size: 22px;
  line-height: 1.2;
}

@media (max-width: $bp-mobile) {
  .illustration { grid-template-columns: 1fr; }

  .qualites {
    margin: -40px 16px 0;
  }
}
</style>
