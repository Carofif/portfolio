<template>
  <router-link class="proj carte" :to="{ name: 'projet', params: { slug: projet.slug } }">
    <div class="cadre"><img class="shot" :src="projet.image" :alt="projet.alt"></div>
    <div class="corps">
      <span class="meta">{{ [projet.domaine, projet.annee].filter(Boolean).join(' · ') }}</span>
      <h2 class="pt">{{ projet.titre }}</h2>
      <p class="contexte">{{ projet.contexteCourt }}</p>
      <div class="role">
        <span class="role-titre">Mon rôle · <span>{{ projet.role }}</span></span>
        <ul>
          <li v-for="r in projet.realisations" :key="r">
            <app-icone nom="coche" :taille="16" class="vi" />
            <span>{{ r }}</span>
          </li>
        </ul>
      </div>
      <div class="pied">
        <span class="chips"><span v-for="t in projet.tags" :key="t" class="chip">{{ t }}</span></span>
        <span class="cta">Étude de cas <span class="ar" aria-hidden="true">→</span></span>
      </div>
    </div>
  </router-link>
</template>

<script setup>
import AppIcone from './AppIcone.vue'

defineProps({
  projet: { type: Object, required: true }
})
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.proj {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  transition: transform .35s $ease, box-shadow .35s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $ombre-survol;
    color: inherit;
  }

  &:hover .shot { transform: scale(1.03); }
  &:hover .pt,
  &:hover .cta { color: $violet-ink; }
  &:hover .ar { transform: translateX(5px); }
}

.cadre {
  overflow: hidden;
  background: $nuit;
  padding: 20px 20px 0;
}

.shot {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: top left;
  border-radius: 10px 10px 0 0;
  transition: transform .7s $ease;
}

.corps {
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}

.meta {
  font-size: 12px;
  font-weight: 600;
  color: $muet;
}

.pt {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
  transition: color .25s;
}

.contexte {
  margin: 0;
  font-size: 15px;
  line-height: 1.55;
  color: $texte-2;
}

.role {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 14px;
  background: #F7F5FC;

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 14px;
    line-height: 1.45;
    color: #2B2942;
  }

  li {
    display: flex;
    gap: 10px;

    svg {
      flex-shrink: 0;
      margin-top: 2px;
    }
  }
}

.role-titre {
  font-size: 12px;
  font-weight: 700;
  color: $violet-ink;
  letter-spacing: .06em;
  text-transform: uppercase;

  span {
    color: $encre;
    text-transform: none;
    letter-spacing: 0;
  }
}

.pied {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  .chips { gap: 6px; }
}

.cta {
  font-size: 14px;
  font-weight: 600;
}

.ar {
  display: inline-block;
  transition: transform .3s;
}
</style>
