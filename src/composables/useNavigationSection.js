import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useNavigationSection () {
  const route = useRoute()
  const router = useRouter()

  function allerA (id, { fluide = true } = {}) {
    if (route.name !== 'accueil') {
      router.push({ name: 'accueil', hash: `#${id}` })
      return
    }
    const cible = document.getElementById(id)
    if (!cible) return
    const top = cible.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(cible).scrollMarginTop || 0)
    window.scrollTo({ top, behavior: fluide ? 'smooth' : 'instant' })
    history.replaceState(history.state, '', `#${id}`)
  }

  return { allerA }
}

export function useSectionActive (ids) {
  const active = ref(null)
  let observateur = null

  onMounted(() => {
    observateur = new IntersectionObserver(entrees => {
      entrees.forEach(e => {
        if (e.isIntersecting) active.value = e.target.id
      })
    }, { rootMargin: '-45% 0px -50% 0px' })

    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observateur.observe(el)
    })
  })

  onBeforeUnmount(() => observateur?.disconnect())

  return active
}
