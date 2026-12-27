<template>
  <div v-if="projet" class="page">
    <entete-secondaire :retour="{ name: 'projets' }" libelle-retour="Tous les projets" />

    <main>
      <section aria-labelledby="h-case" class="intro">
        <div class="halo" aria-hidden="true" />
        <div class="wrap">
          <div class="g12 entete">
            <div class="presentation">
              <span class="eyebrow">Étude de cas · {{ position }}</span>
              <h1 id="h-case" class="serif titre">{{ titreDebut }} <span class="vi italique">{{ titreFin }}.</span></h1>
              <p class="chapo">{{ projet.accroche }}</p>
              <span class="chips"><span v-for="t in projet.tags" :key="t" class="chip">{{ t }}</span></span>
            </div>
            <dl class="carte fiche">
              <div v-for="f in fiche" :key="f.libelle">
                <dt>{{ f.libelle }}</dt>
                <dd>{{ f.valeur }}</dd>
              </div>
            </dl>
          </div>
          <figure class="figure">
            <div class="ecrin">
              <img :src="projet.image" :alt="projet.alt">
            </div>
            <figcaption v-if="projet.legende">{{ projet.legende }}</figcaption>
          </figure>
        </div>
      </section>

      <div class="wrap corps">
        <div class="g12 corps-grille">
          <nav class="sommaire t-hide" aria-label="Sommaire">
            <span class="eyebrow">Sommaire</span>
            <a v-for="s in sections" :key="s.id" :href="`#${s.id}`" @click.prevent="aller(s.id)">{{ s.titre }}</a>
          </nav>

          <div class="contenu">
            <section
              v-for="(s, i) in sections"
              :id="s.id"
              :key="s.id"
              class="bloc"
              :class="{ accent: s.id === 'produit' }"
              :aria-labelledby="`h-${s.id}`"
            >
              <div class="bloc-titre">
                <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
                <h2 :id="`h-${s.id}`">{{ s.titre }}</h2>
              </div>

              <p v-if="s.id === 'contexte'" class="texte-long">{{ s.contenu }}</p>

              <p v-else-if="s.id === 'objectif'" class="serif citation">« {{ s.contenu }} »</p>

              <ul v-else-if="s.id === 'role'" class="puces">
                <li v-for="r in s.contenu" :key="r"><span class="vi" aria-hidden="true">●</span>{{ r }}</li>
              </ul>

              <div v-else-if="s.id === 'technique'" class="pile">
                <p v-if="s.contenu.texte" class="texte-long">{{ s.contenu.texte }}</p>
                <div class="mini-cartes">
                  <div v-for="t in s.contenu.stack" :key="t.libelle + t.valeur" class="carte mini">
                    <span>{{ t.libelle }}</span><strong>{{ t.valeur }}</strong>
                  </div>
                </div>
                <img v-if="s.contenu.schema" :src="s.contenu.schema" :alt="s.contenu.schemaAlt" class="schema">
              </div>

              <div v-else-if="s.id === 'produit'" class="pile">
                <p class="texte-long">{{ s.contenu.texte }}</p>
                <div class="mini-cartes">
                  <div v-for="p in s.contenu.points" :key="p.libelle" class="carte mini">
                    <span>{{ p.libelle }}</span><strong>{{ p.valeur }}</strong>
                  </div>
                </div>
              </div>

              <div v-else-if="s.id === 'defis'" class="defis">
                <div class="carte defi">
                  <span class="etiquette">Difficulté</span>
                  <p class="texte-long">{{ s.contenu.difficulte }}</p>
                </div>
                <div class="carte defi">
                  <span class="etiquette vi">Arbitrage &amp; résolution</span>
                  <p class="texte-long">{{ s.contenu.resolution }}</p>
                </div>
              </div>

              <div v-else-if="s.id === 'resultats'" class="resultats">
                <div v-for="r in s.contenu" :key="r.libelle" class="carte resultat">
                  <span class="serif vi">{{ r.valeur }}</span>
                  <span>{{ r.libelle }}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <router-link class="suivant bandeau-sombre" :to="{ name: 'projet', params: { slug: suivant.slug } }">
        <div class="wrap suivant-contenu">
          <span class="pile">
            <span class="eyebrow">Projet suivant</span>
            <span class="serif suivant-titre">{{ suivant.titre }}</span>
            <span class="chips"><span v-for="t in suivant.tags" :key="t" class="chip">{{ t }}</span></span>
          </span>
          <span class="ar" aria-hidden="true">→</span>
        </div>
      </router-link>
    </main>

    <app-pied />
  </div>
</template>

<script setup>
import { computed, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import AppPied from '@/components/layout/AppPied.vue'
import EnteteSecondaire from '@/components/layout/EnteteSecondaire.vue'
import { projets, trouverProjet } from '@/data/projets'

const props = defineProps({
  slug: { type: String, required: true }
})

const router = useRouter()

const projet = computed(() => trouverProjet(props.slug))

watchEffect(() => {
  if (!projet.value) router.replace({ name: 'projets' })
})

const index = computed(() => projets.findIndex(p => p.slug === props.slug))
const position = computed(() => `${String(index.value + 1).padStart(2, '0')} / ${String(projets.length).padStart(2, '0')}`)
const suivant = computed(() => projets[(index.value + 1) % projets.length])

const titreDebut = computed(() => projet.value.titre.split(' ').slice(0, -1).join(' '))
const titreFin = computed(() => projet.value.titre.split(' ').slice(-1)[0])

const fiche = computed(() => [
  { libelle: 'Mon rôle', valeur: projet.value.role },
  { libelle: 'Domaine', valeur: projet.value.domaineDetail || projet.value.domaine },
  { libelle: 'Équipe', valeur: projet.value.equipe },
  { libelle: 'Année', valeur: projet.value.annee }
].filter(f => f.valeur))

const sections = computed(() => {
  const p = projet.value
  const e = p.etude || {}
  return [
    { id: 'contexte', titre: 'Contexte', contenu: e.contexte || p.contexteCourt },
    { id: 'objectif', titre: 'Objectif', contenu: e.objectif },
    { id: 'role', titre: 'Mon rôle', contenu: e.role || p.realisations },
    {
      id: 'technique',
      titre: 'Approche technique',
      contenu: e.technique || { stack: p.tags.map(t => ({ libelle: 'Technologie', valeur: t })) }
    },
    { id: 'produit', titre: 'Réflexion produit', contenu: e.produit },
    { id: 'defis', titre: 'Défis & arbitrages', contenu: e.defi },
    { id: 'resultats', titre: 'Résultats', contenu: e.resultats }
  ].filter(s => s.contenu)
})

function aller (id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.page { overflow-x: clip; }

.intro {
  position: relative;
  overflow: hidden;
  padding: 40px 0 0;
}

.halo {
  position: absolute;
  right: -160px;
  top: -200px;
  width: 700px;
  height: 700px;
  border-radius: 50%;
  background: $lavande;
  pointer-events: none;
}

.wrap { position: relative; }

.entete {
  row-gap: 28px;
  align-items: end;
}

.presentation {
  grid-column: 1 / 9;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.titre {
  margin: 0;
  font-size: clamp(44px, 5.4vw, 80px);
  line-height: 1;
}

.chapo {
  margin: 0;
  font-size: 19px;
  line-height: 1.6;
  color: $texte-2;
  max-width: 50ch;
}

.fiche {
  grid-column: 9 / 13;
  margin: 0;
  padding: 8px 24px;
  display: flex;
  flex-direction: column;

  div {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 0;

    & + div { border-top: 1px solid $separateur; }
  }

  dt {
    font-size: 13px;
    color: $muet;
  }

  dd {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    text-align: right;
  }
}

.figure {
  margin: 48px 0 0;

  figcaption {
    margin-top: 12px;
    font-size: 13px;
    color: $muet;
  }
}

.ecrin {
  background: $nuit;
  border-radius: 24px;
  padding: 40px 40px 0;
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    right: -10%;
    top: -40%;
    width: 60%;
    height: 140%;
    background: radial-gradient(closest-side, rgba(106, 69, 240, .45), transparent);
  }

  img {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 8;
    object-fit: cover;
    object-position: top left;
    border-radius: 14px 14px 0 0;
  }
}

.corps {
  padding-top: 80px;
  padding-bottom: 96px;
}

.corps-grille { align-items: start; }

.sommaire {
  grid-column: 1 / 3;
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 44px;

  .eyebrow { margin-bottom: 12px; }

  a {
    display: flex;
    align-items: center;
    min-height: 40px;
    text-decoration: none;
    font-size: 14px;
    color: $texte-2;
    border-left: 2px solid $bordure-2;
    padding-left: 14px;
    transition: border-color .2s, color .2s;

    &:hover {
      border-left-color: $violet;
      color: $violet-ink;
    }
  }
}

.contenu { grid-column: 4 / 13; }

.bloc {
  padding: 44px 0;
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 28px;
  scroll-margin-top: 24px;

  & + & { border-top: 1px solid $bordure-2; }

  &.accent {
    background: $lavande;
    border-radius: 24px;
    border-top: none;
    padding: 40px;
    margin: 20px 0;

    & + .bloc { border-top: none; }
  }
}

.bloc-titre {
  display: flex;
  flex-direction: column;
  gap: 8px;

  h2 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
  }
}

.num {
  font-family: $font-serif;
  font-size: 40px;
  line-height: 1;
  color: $violet;
}

.texte-long {
  margin: 0;
  font-size: 17px;
  line-height: 1.65;
  color: $texte-2;
}

.citation {
  margin: 0;
  font-size: 30px;
  line-height: 1.3;
  font-style: italic;
}

.puces {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 16px;
  line-height: 1.5;

  li {
    display: flex;
    gap: 12px;
  }
}

.pile {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.mini-cartes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
  gap: 14px;
}

.mini {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  span {
    font-size: 12px;
    color: $muet;
  }
}

.schema {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;
  border-radius: 20px;
}

.defis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 16px;
}

.defi {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .texte-long { font-size: 16px; }
}

.etiquette {
  font-size: 12px;
  font-weight: 600;
  color: $muet;

  &.vi { color: $violet-ink; }
}

.resultats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 16px;
}

.resultat {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .serif { font-size: 48px; }

  span:last-child {
    font-size: 14px;
    color: $texte-2;
  }
}

.suivant {
  display: block;
  text-decoration: none;
  color: #FFFFFF;

  &:hover { color: #FFFFFF; }

  .eyebrow { color: $lavande-claire; }

  .chip {
    background: rgba(185, 166, 255, .16);
    color: #DCD2FF;
  }

  .pile { gap: 10px; }

  .ar {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: $violet;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    transition: transform .35s;
  }

  &:hover .ar { transform: translateX(10px); }
}

.suivant-contenu {
  padding-top: 64px;
  padding-bottom: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.suivant-titre {
  font-size: clamp(36px, 4.4vw, 60px);
  line-height: 1;
}

@media (max-width: 900px) {
  .g12 > * { grid-column: 1 / -1 !important; }
  .sommaire { display: none; }
  .bloc { grid-template-columns: 1fr; }
  .bloc.accent { padding: 28px; }
  .ecrin { padding: 20px 20px 0; }
}
</style>
