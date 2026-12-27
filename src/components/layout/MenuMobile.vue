<template>
  <b-modal
    :model-value="modelValue"
    full-screen
    scroll="clip"
    :can-cancel="['escape']"
    custom-class="menu-mobile"
    aria-modal
    aria-label="Menu"
    @update:model-value="emit('update:modelValue', $event)"
    @after-leave="allerCible"
  >
    <div class="panneau">
      <div class="haut">
        <logo-nom />
        <button type="button" class="soc fermer" aria-label="Fermer le menu" @click="fermer">
          <app-icone nom="fermer" :taille="18" />
        </button>
      </div>

      <nav aria-label="Menu mobile" class="liens">
        <a
          v-for="item in navigation"
          :key="item.id"
          :href="`/#${item.id}`"
          class="serif lien"
          @click.prevent="choisir(item.id)"
        >
          {{ item.libelleCourt || item.libelle }}
          <span v-if="item.badge" class="chip">{{ item.badge }}</span>
        </a>
      </nav>

      <div class="actions">
        <a class="btn" href="/#contact" @click.prevent="choisir('contact')">
          Me contacter <app-icone nom="mail" :taille="16" />
        </a>
        <a class="btn btn-o" :href="profil.liens.linkedin" target="_blank" rel="noopener">Mon profil LinkedIn</a>
      </div>
    </div>
  </b-modal>
</template>

<script setup>
import AppIcone from '@/components/ui/AppIcone.vue'
import LogoNom from './LogoNom.vue'
import { navigation, profil } from '@/data/profil'

defineProps({
  modelValue: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'aller'])

function fermer () {
  emit('update:modelValue', false)
}

let cible = null

function choisir (id) {
  cible = id
  fermer()
}

function allerCible () {
  if (!cible) return
  emit('aller', cible)
  cible = null
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.panneau {
  min-height: 100dvh;
  background: $fond;
  display: flex;
  flex-direction: column;
  padding: 16px 20px 24px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    right: -140px;
    bottom: -120px;
    width: 380px;
    height: 380px;
    border-radius: 50%;
    background: $lavande;
    pointer-events: none;
  }

  > * { position: relative; }
}

.haut {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 56px;
  font-size: 19px;
}

.fermer {
  background: $nuit;
  color: #FFFFFF;
  border-color: $nuit;
}

.liens {
  display: flex;
  flex-direction: column;
  margin-top: 28px;
}

.lien {
  font-size: 38px;
  text-decoration: none;
  padding: 12px 0;
  border-bottom: 1px solid $bordure-2;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .chip { font-family: $font-sans; }
}

.actions {
  margin-top: auto;
  padding-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>

<style lang="scss">
.modal.menu-mobile .modal-content {
  background: transparent;
  max-height: none;
}
</style>
