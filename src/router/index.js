import { createRouter, createWebHistory } from 'vue-router'
import AccueilView from '@/views/AccueilView.vue'
import { trouverProjet } from '@/data/projets'

const routes = [
  { path: '/', name: 'accueil', component: AccueilView },
  { path: '/projets', name: 'projets', component: () => import('@/views/ProjetsView.vue') },
  { path: '/projets/:slug', name: 'projet', component: () => import('@/views/ProjetView.vue'), props: true },
  { path: '/:pathMatch(.*)*', redirect: { name: 'accueil' } }
]

const titreSite = 'Carolle Bonou — Développeuse Fullstack & Product Owner certifiée PSPO I'

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior (to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      const memePage = from.name === to.name
      return new Promise(resolve => setTimeout(() => resolve({ el: to.hash, top: 88, behavior: memePage ? 'smooth' : 'instant' }), memePage ? 0 : 100))
    }
    return { top: 0 }
  }
})

router.afterEach(to => {
  if (to.name === 'projets') document.title = 'Projets — Carolle Bonou'
  else if (to.name === 'projet') document.title = `${trouverProjet(to.params.slug)?.titre ?? 'Projet'} — Carolle Bonou`
  else document.title = titreSite
})

export default router
