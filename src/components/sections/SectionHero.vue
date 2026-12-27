<template>
  <section aria-label="Présentation" class="hero">
    <div class="halo" aria-hidden="true" />
    <div class="wrap">
      <div class="g12 m-gap grille">
        <div class="t-full texte-hero">
          <p class="impression-seule nom-imprime serif">{{ profil.prenom }} {{ profil.nom }}</p>
          <span class="eyebrow rise sur-titre">{{ profil.titre }}<br><span class="vi">&amp; certifiée {{ profil.certification }}</span></span>
          <h1 class="serif rise d1 titre">Des solutions digitales pour des résultats <span class="vi italique">concrets.</span></h1>
          <p class="rise d2 intro">Je conçois et développe des applications web performantes, en alliant technologie, compréhension métier et vision produit.</p>
          <div class="rise d2 actions">
            <a class="btn" href="/#projets" @click.prevent="allerA('projets')">
              Découvrir mes projets <span class="ar"><app-icone nom="fleche" :taille="18" /></span>
            </a>
            <a class="btn btn-o" href="/#contact" @click.prevent="allerA('contact')">Me contacter</a>
          </div>
          <p class="impression-seule coordonnees">
            {{ profil.localisation }} · {{ profil.email }}<br>
            {{ sansProtocole(profil.liens.linkedin) }} · {{ sansProtocole(profil.liens.github) }}<br>
            PSPO I vérifiable : {{ sansProtocole(profil.liens.certification) }}
          </p>
          <span class="rise d3 dispo"><span class="pastille" aria-hidden="true" />{{ profil.disponibilite }}</span>
          <div class="rise d3 bas">
            <liens-sociaux />
            <dl class="chiffres">
              <div v-for="c in profil.chiffres" :key="c.libelle.join()" class="chiffre">
                <dt class="serif valeur">{{ c.valeur }}<span v-if="c.suffixe" class="vi">{{ c.suffixe }}</span></dt>
                <dd>{{ c.libelle[0] }}<br>{{ c.libelle[1] }}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div class="t-full rise d2 visuel ecran-seul">
          <span class="script mots m-hide" aria-hidden="true">
            Code<span>Create</span><span>Solve</span><span>Impact</span>
          </span>
          <div class="arche">
            <div class="disque" aria-hidden="true" />
            <span class="serif initiales" aria-hidden="true">CB</span>
            <img :src="imgGestion" alt="Aperçu d’une application de gestion commerciale développée en Vue.js et .NET" class="capture">
            <div class="carte badge-pspo">
              <span class="ico rond"><app-icone nom="medaille" :trait="1.6" /></span>
              <span class="pile"><strong>Certifiée {{ profil.certification }}</strong><span class="mute">Scrum.org</span></span>
            </div>
            <div class="carte badge-stack">
              <span class="stack-titre">&lt;/&gt; Fullstack</span>
              <span class="chips"><span class="chip">Vue.js</span><span class="chip">.NET</span><span class="chip">SQL</span></span>
            </div>
          </div>
          <div class="carte idee m-hide">
            <div class="pile idee-gauche">
              <span class="serif idee-titre">De l’idée<br>à l’impact</span>
              <a href="/#produit" class="soc rond-lien" aria-label="Voir ma démarche produit" @click.prevent="allerA('produit')">
                <app-icone nom="fleche" :taille="16" />
              </a>
            </div>
            <ul class="idee-liste">
              <li>Développement</li><li>Produit</li><li>Transformation digitale</li>
            </ul>
          </div>
        </div>
      </div>
      <a href="/#apropos" class="defiler m-hide ecran-seul" @click.prevent="allerA('apropos')">
        <span class="cue" aria-hidden="true" /><span>Scroll</span>
      </a>
    </div>
  </section>
</template>

<script setup>
import AppIcone from '@/components/ui/AppIcone.vue'
import LiensSociaux from '@/components/ui/LiensSociaux.vue'
import imgGestion from '@/assets/images/projet-gestion-commerciale.svg'
import { profil } from '@/data/profil'
import { useNavigationSection } from '@/composables/useNavigationSection'

const sansProtocole = url => url.replace(/^https?:\/\/(www\.)?/, '')

const { allerA } = useNavigationSection()
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.hero {
  position: relative;
  padding: 24px 0 72px;
}

.halo {
  position: absolute;
  right: -180px;
  top: -320px;
  width: 900px;
  height: 900px;
  border-radius: 50%;
  background: $lavande;
  opacity: .7;
  pointer-events: none;
}

.wrap { position: relative; }

.grille {
  align-items: center;
  row-gap: 40px;
}

.texte-hero {
  grid-column: 1 / 7;
  display: flex;
  flex-direction: column;
  gap: 26px;
  padding-top: 24px;
}

.sur-titre {
  color: $encre;
  line-height: 1.6;
}

.titre {
  margin: 0;
  font-size: clamp(48px, 5.6vw, 84px);
  line-height: .98;
  letter-spacing: -.035em;
}

.intro {
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
  color: $texte-2;
  max-width: 46ch;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.dispo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: $texte-3;
}

.pastille {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: $succes;
  box-shadow: 0 0 0 4px rgba(31, 157, 99, .15);
}

.bas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 28px;
  margin-top: 8px;
}

.chiffres {
  margin: 0;
  display: flex;
}

.chiffre {
  padding: 0 24px;
  border-left: 1px solid #DCD6E8;
  display: flex;
  flex-direction: column;
  gap: 2px;

  dd {
    margin: 0;
    font-size: 12px;
    color: $muet;
    line-height: 1.3;
  }
}

.valeur {
  font-size: 36px;
  line-height: 1;
}

.visuel {
  grid-column: 7 / 13;
  position: relative;
  padding: 0 0 40px 40px;
}

.mots {
  position: absolute;
  left: -20px;
  top: 40px;
  z-index: 3;
  font-size: 46px;
  line-height: .9;
  color: $violet-ink;
  transform: rotate(-12deg);
  display: flex;
  flex-direction: column;

  span:nth-child(1) { padding-left: 14px; }
  span:nth-child(2) { padding-left: 28px; }
  span:nth-child(3) { padding-left: 42px; }
}

.arche {
  position: relative;
  margin-left: auto;
  width: min(100%, 500px);
  aspect-ratio: 4 / 5;
  border-radius: 260px 260px 28px 28px;
  overflow: hidden;
  background: $lavande-2;
}

.disque {
  position: absolute;
  left: 50%;
  top: 18%;
  width: 340px;
  height: 340px;
  margin-left: -170px;
  border-radius: 50%;
  background: $lavande;
}

.initiales {
  position: absolute;
  left: 0;
  right: 0;
  top: 9%;
  text-align: center;
  font-size: 150px;
  line-height: 1;
  font-style: italic;
  color: $violet-ink;
  opacity: .16;
}

.capture {
  position: absolute;
  left: 12%;
  top: 36%;
  width: 118%;
  max-width: none;
  border-radius: 16px;
  box-shadow: 0 30px 60px -24px rgba(20, 18, 58, .45);
}

.badge-pspo {
  position: absolute;
  right: 22px;
  top: 25%;
  padding: 12px 16px;
  display: flex;
  gap: 12px;
  align-items: center;
  border-radius: 16px;

  strong { font-size: 14px; }
  .mute { font-size: 12px; }
}

.rond {
  width: 38px;
  height: 38px;
  border-radius: 50%;
}

.pile {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.badge-stack {
  position: absolute;
  left: 22px;
  top: 62%;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-radius: 16px;

  .chips { gap: 6px; }
}

.stack-titre {
  font-size: 12px;
  font-weight: 700;
  color: $nuit;
}

.idee {
  position: absolute;
  left: 0;
  bottom: 0;
  z-index: 2;
  padding: 22px 24px;
  display: flex;
  gap: 22px;
  align-items: center;
}

.idee-gauche { gap: 14px; }

.idee-titre {
  font-size: 26px;
  line-height: 1.05;
}

.rond-lien {
  width: 36px;
  height: 36px;
  border-radius: 50%;
}

.idee-liste {
  list-style: none;
  margin: 0;
  padding: 0 0 0 20px;
  border-left: 1px solid $bordure;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: $texte-3;
}

.defiler {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  margin-top: 24px;
  min-height: 44px;

  span:last-child {
    font-size: 11px;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: $muet;
  }
}

.cue {
  display: block;
  width: 1px;
  height: 36px;
  background: #D9D3E6;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: -36px;
    width: 1px;
    height: 36px;
    background: $nuit;
    animation: cue 2.2s cubic-bezier(.6, 0, .3, 1) infinite;
  }
}

@keyframes cue {
  to { top: 36px; }
}

@media (max-width: $bp-tablette) {
  .visuel { padding-left: 0; }
  .arche { margin-inline: auto; }
}

@media (max-width: $bp-mobile) {
  .chiffre { padding: 0 16px; }
  .chiffre:first-child { padding-left: 0; border-left: none; }
}
</style>
