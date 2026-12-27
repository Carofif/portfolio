<template>
  <header id="top" class="entete">
    <div class="wrap barre">
      <a href="/#top" class="marque" @click.prevent="allerHaut">
        <logo-nom />
      </a>

      <nav class="liens" aria-label="Navigation principale">
        <a
          class="navl"
          :class="{ on: !active || active === 'top' }"
          href="/#top"
          :aria-current="!active ? 'page' : undefined"
          @click.prevent="allerHaut"
        >Accueil</a>
        <a
          v-for="item in navigation"
          :key="item.id"
          class="navl"
          :class="{ on: active === item.id }"
          :href="`/#${item.id}`"
          :aria-current="active === item.id ? 'true' : undefined"
          @click.prevent="allerA(item.id)"
        >{{ item.libelle }}</a>
      </nav>

      <a class="btn btn-s liens" href="/#contact" @click.prevent="allerA('contact')">
        Me contacter
        <app-icone nom="mail" :taille="16" />
      </a>

      <button
        class="burger soc"
        type="button"
        aria-label="Ouvrir le menu"
        :aria-expanded="menuOuvert ? 'true' : 'false'"
        @click="menuOuvert = true"
      >
        <app-icone nom="menu" />
      </button>
    </div>

    <teleport to="body">
      <menu-mobile v-model="menuOuvert" @aller="id => allerA(id, { fluide: false })" />
    </teleport>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import AppIcone from '@/components/ui/AppIcone.vue'
import LogoNom from './LogoNom.vue'
import MenuMobile from './MenuMobile.vue'
import { navigation } from '@/data/profil'
import { useNavigationSection, useSectionActive } from '@/composables/useNavigationSection'

const menuOuvert = ref(false)
const { allerA } = useNavigationSection()
const active = useSectionActive(navigation.map(n => n.id))

function allerHaut () {
  window.scrollTo({ top: 0, behavior: 'smooth' })
  history.replaceState(history.state, '', '/')
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.entete {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(250, 248, 245, .86);
  backdrop-filter: blur(12px);
}

.barre {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 84px;
}

.marque {
  text-decoration: none;
  font-size: 21px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

nav.liens {
  display: flex;
  align-items: center;
  gap: 30px;
}

.navl {
  text-decoration: none;
  font-size: 14px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  position: relative;
  color: $texte-3;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 8px;
    height: 2px;
    background: $violet;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform .3s $ease;
  }

  &:hover,
  &.on { color: $violet-ink; }

  &:hover::after,
  &.on::after { transform: scaleX(1); }
}

.burger { display: none; }

@media (max-width: $bp-tablette) {
  nav.liens { gap: 20px; }
}

@media (max-width: 980px) {
  .liens { display: none !important; }
  .burger { display: inline-flex; }
}
</style>
