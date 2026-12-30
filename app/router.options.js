// Position on the page after a change of address
export default {
  async scrollBehavior(to, from, saved) {
    // Within a page, the browser scrolls to the stops of the street and goes back to the right place.
    // Nuxt turns the second part off.
    history.scrollRestoration = 'auto'
    const arrival = !from.matched.length
    if (!arrival && to.path === from.path) return false
    // Reload, or return from another site: the browser does it too
    if (arrival && performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return false

    if (!arrival) {
      await new Promise((resolve) => { useNuxtApp().hooks.hookOnce('page:loading:end', resolve) })
      if (saved) return { ...saved, behavior: 'instant' }
    }
    const stop = document.getElementById(to.hash.slice(1))
    if (stop) stop.scrollIntoView({ behavior: 'instant' })
    return stop || arrival ? false : { top: 0, behavior: 'instant' }
  },
}
