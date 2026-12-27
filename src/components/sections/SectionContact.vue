<template>
  <section id="contact" aria-labelledby="h-contact" class="contact">
    <div class="halo" aria-hidden="true" />
    <div class="wrap">
      <div class="g12 m-gap grille">
        <div class="t-full colonne">
          <span class="eyebrow">Contact</span>
          <h2 id="h-contact" class="serif titre">Travaillons <span class="vi italique">ensemble !</span></h2>
          <p class="texte accroche">Une opportunité, un projet ou simplement envie d’échanger ? N’hésitez pas à me contacter. Je serai ravie de discuter avec vous.</p>
          <ul class="infos">
            <li><span class="ico"><app-icone nom="cloche" :taille="22" :trait="1.6" /></span><span>{{ profil.disponibilite }}</span></li>
            <li><span class="ico"><app-icone nom="lieu" :taille="22" :trait="1.6" /></span><span>{{ profil.localisation }}</span></li>
            <li><span class="ico"><app-icone nom="mail" :taille="22" :trait="1.6" /></span><a :href="`mailto:${profil.email}`">{{ profil.email }}</a></li>
          </ul>
          <liens-sociaux />
        </div>

        <form class="carte t-full formulaire ecran-seul" novalidate aria-label="Formulaire de contact" @submit.prevent="envoyer">
          <b-field label="Nom *" label-for="c-nom" v-bind="etat('nom')">
            <b-input id="c-nom" v-model="form.nom" autocomplete="name" placeholder="Votre nom" />
          </b-field>
          <b-field label="Email *" label-for="c-email" v-bind="etat('email')">
            <b-input id="c-email" v-model="form.email" type="email" autocomplete="email" placeholder="vous@exemple.com" />
          </b-field>
          <b-field label="Sujet *" label-for="c-sujet" v-bind="etat('sujet')">
            <b-select id="c-sujet" v-model="form.sujet" placeholder="Choisir un sujet" expanded>
              <option v-for="s in sujets" :key="s.valeur" :value="s.valeur">{{ s.libelle }}</option>
            </b-select>
          </b-field>
          <b-field label="Message *" label-for="c-message" v-bind="etat('message')">
            <b-input id="c-message" v-model="form.message" type="textarea" rows="4" placeholder="Votre message…" />
          </b-field>
          <button class="btn envoyer" type="submit" :disabled="envoi">
            {{ envoi ? 'Ouverture…' : 'Envoyer le message' }}
            <span class="ar"><app-icone nom="fleche" :taille="18" /></span>
          </button>
          <b-notification v-if="envoye" type="is-success" :closable="false" role="status" class="succes">
            Merci ! Votre messagerie s’ouvre avec le message prêt à être envoyé à {{ profil.email }}.
          </b-notification>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import AppIcone from '@/components/ui/AppIcone.vue'
import LiensSociaux from '@/components/ui/LiensSociaux.vue'
import { profil } from '@/data/profil'

const sujets = [
  { valeur: 'opportunite', libelle: 'Opportunité professionnelle' },
  { valeur: 'projet', libelle: 'Projet' },
  { valeur: 'echange', libelle: 'Échange' }
]

const form = reactive({ nom: '', email: '', sujet: null, message: '' })
const soumis = ref(false)
const envoi = ref(false)
const envoye = ref(false)

const erreurs = computed(() => ({
  nom: !form.nom.trim() ? 'Indiquez votre nom.' : null,
  email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? 'Saisissez une adresse e-mail valide.' : null,
  sujet: !form.sujet ? 'Choisissez un sujet.' : null,
  message: form.message.trim().length < 10 ? 'Quelques mots de plus (10 caractères minimum).' : null
}))

function etat (champ) {
  const message = soumis.value ? erreurs.value[champ] : null
  return message ? { type: 'is-danger', message } : {}
}

function envoyer () {
  soumis.value = true
  envoye.value = false
  if (Object.values(erreurs.value).some(Boolean)) return

  envoi.value = true
  const sujet = sujets.find(s => s.valeur === form.sujet).libelle
  const corps = `${form.message.trim()}\n\n${form.nom.trim()}\n${form.email.trim()}`
  window.location.href = `mailto:${profil.email}?subject=${encodeURIComponent(`[Portfolio] ${sujet}`)}&body=${encodeURIComponent(corps)}`

  setTimeout(() => {
    envoi.value = false
    envoye.value = true
  }, 600)
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.contact {
  padding: 80px 0 110px;
  position: relative;
  overflow: hidden;
}

.halo {
  position: absolute;
  left: -200px;
  bottom: -340px;
  width: 760px;
  height: 560px;
  border-radius: 50%;
  background: $lavande;
  opacity: .8;
  pointer-events: none;
}

.wrap { position: relative; }

.grille {
  row-gap: 40px;
  align-items: start;
}

.colonne {
  grid-column: 1 / 6;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.titre {
  margin: 0;
  font-size: clamp(44px, 4.6vw, 68px);
  line-height: 1;
}

.accroche { max-width: 40ch; }

.infos {
  list-style: none;
  margin: 16px 0 8px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;

  li {
    display: flex;
    gap: 16px;
    align-items: center;
    font-size: 15px;
  }

  a {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
  }
}

.formulaire {
  grid-column: 7 / 13;
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  :deep(.field) { margin-bottom: 0; }

  :deep(.label) {
    font-size: 13px;
    font-weight: 600;
    color: $encre;
    margin-bottom: 8px;
  }

  :deep(.input),
  :deep(.textarea),
  :deep(.select select) {
    font-family: inherit;
    font-size: 16px;
    color: $encre;
    background: $champ;
    border: 1.5px solid $bordure-2;
    border-radius: 12px;
    box-shadow: none;
    transition: border-color .2s, background .2s, box-shadow .2s;
  }

  :deep(.input),
  :deep(.select select) {
    height: 50px;
    padding-inline: 14px;
  }

  :deep(.select:not(.is-multiple)) { height: 50px; }
  :deep(.select:not(.is-multiple):not(.is-loading)::after) { border-color: $violet-ink; }

  :deep(.textarea) {
    min-height: 130px;
    padding: 12px 14px;
    line-height: 1.5;
  }

  :deep(.input::placeholder),
  :deep(.textarea::placeholder) { color: #8B88A0; }

  :deep(.input:hover),
  :deep(.textarea:hover),
  :deep(.select select:hover) { border-color: #CFC4F5; }

  :deep(.input:focus),
  :deep(.textarea:focus),
  :deep(.select select:focus) {
    outline: none;
    background: #FFFFFF;
    border-color: $violet;
    box-shadow: 0 0 0 4px rgba(106, 69, 240, .14);
  }

  :deep(.is-danger.input),
  :deep(.is-danger.textarea),
  :deep(.select.is-danger select) {
    border-color: $erreur;
    background: #FFF7F7;
  }

  :deep(.help.is-danger) {
    font-size: 13px;
    color: $erreur-texte;
  }

  :deep(.icon.is-right) { display: none; }
  :deep(.has-icons-right .input) { padding-right: 14px; }
}

.envoyer {
  width: 100%;
  border-radius: 12px;
}

.succes {
  margin: 0;
  padding: 14px 16px;
  border-radius: 12px;
  background: #EAF7F0;
  color: #155C3B;
  font-size: 14px;
}
</style>
