<template>
  <section id="projets" aria-labelledby="h-proj" class="projets">
    <div class="wrap">
      <div class="g12 m-gap entete">
        <div class="t-full colonne">
          <span class="eyebrow">Mes réalisations</span>
          <h2 id="h-proj" class="serif titre-section">Des projets concrets,<br>des solutions <span class="vi italique">utiles.</span></h2>
        </div>
        <div class="t-full colonne-droite">
          <p class="texte">Une sélection de projets qui illustrent ma capacité à comprendre les besoins, à concevoir et à développer des solutions adaptées, du front au back.</p>
          <router-link :to="{ name: 'projets' }" class="lien-fleche">Voir tous les projets →</router-link>
        </div>
      </div>

      <div class="g12 m-gap grille ecran-seul">
        <router-link
          v-if="projetVedette"
          class="proj carte t-full vedette"
          :to="{ name: 'projet', params: { slug: projetVedette.slug } }"
        >
          <div class="cadre"><img class="shot" :src="projetVedette.image" :alt="projetVedette.alt"></div>
          <div class="corps">
            <div class="pile">
              <h3 class="pt">{{ projetVedette.titre }}</h3>
              <p>{{ projetVedette.accroche }}</p>
              <span class="chips"><span v-for="t in projetVedette.tags" :key="t" class="chip">{{ t }}</span></span>
            </div>
            <span class="go" aria-hidden="true"><app-icone nom="fleche" :taille="16" /></span>
          </div>
        </router-link>

        <div class="t-full liste">
          <router-link
            v-for="p in projetsAccueil"
            :key="p.slug"
            class="proj carte mini"
            :to="{ name: 'projet', params: { slug: p.slug } }"
          >
            <div class="vignette"><img class="shot" :src="p.image" :alt="p.alt"></div>
            <div class="pile">
              <h3 class="pt">{{ p.titre }}</h3>
              <span class="chips"><span v-for="t in p.tags" :key="t" class="chip">{{ t }}</span></span>
            </div>
            <span class="go" aria-hidden="true"><app-icone nom="fleche" :taille="16" /></span>
          </router-link>
        </div>
      </div>
      <ul class="impression-seule projets-imprimes">
        <li v-for="p in projets" :key="p.slug">
          <strong>{{ p.titre }}</strong><span v-if="p.annee"> · {{ p.annee }}</span>
          <span class="role-imprime">{{ p.role }}</span>
          <span>{{ p.accroche }}</span>
          <span class="tags-imprimes">{{ p.tags.join(' · ') }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import AppIcone from '@/components/ui/AppIcone.vue'
import { projets, projetVedette, projetsAccueil } from '@/data/projets'
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.projets { padding: 110px 0; }

.entete {
  row-gap: 20px;
  align-items: end;
}

.colonne {
  grid-column: 1 / 8;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.colonne-droite {
  grid-column: 8 / 13;
  display: flex;
  flex-direction: column;
  gap: 12px;

  .texte {
    font-size: 15px;
    line-height: 1.65;
  }
}

.grille {
  margin-top: 48px;
  row-gap: 20px;
  align-items: stretch;
}

.proj {
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  transition: transform .35s $ease, box-shadow .35s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $ombre-survol;
    color: inherit;
  }

  .shot { transition: transform .7s $ease; }
  &:hover .shot { transform: scale(1.03); }

  .pt {
    margin: 0;
    font-weight: 700;
    transition: color .25s;
  }

  &:hover .pt { color: $violet-ink; }

  &:hover .go {
    background: $violet;
    border-color: $violet;
    color: #FFFFFF;
  }
}

.go {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid #D9D3E6;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background .25s, color .25s, border-color .25s;
}

.pile {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.vedette {
  grid-column: 1 / 8;
  display: flex;
  flex-direction: column;

  .cadre {
    overflow: hidden;
    background: $nuit;
    padding: 28px 28px 0;
  }

  .shot {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: top left;
    border-radius: 12px 12px 0 0;
  }

  .corps {
    padding: 24px 28px 28px;
    display: flex;
    gap: 20px;
    align-items: flex-start;
    justify-content: space-between;
  }

  .pt { font-size: 22px; }

  p {
    margin: 0;
    font-size: 15px;
    line-height: 1.55;
    color: $muet;
  }

  .chips { margin-top: 4px; }
}

.liste {
  grid-column: 8 / 13;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mini {
  padding: 18px;
  display: flex;
  gap: 18px;
  align-items: center;
  flex: 1;

  .pile {
    flex: 1;
    gap: 8px;
  }

  .pt { font-size: 17px; }
  .chips { gap: 6px; }
}

.vignette {
  width: 120px;
  flex-shrink: 0;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  overflow: hidden;
  background: $nuit;

  // Zoom sur le pictogramme (arche à droite du visuel 16:9)
  .shot {
    display: block;
    width: 260%;
    max-width: none;
    margin: -35% 0 0 -138%;
  }
}

@media (max-width: 480px) {
  .vignette { width: 88px; }
}
</style>
