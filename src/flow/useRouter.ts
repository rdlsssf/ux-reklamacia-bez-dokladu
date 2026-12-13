import { useCallback, useEffect, useState } from 'react'
import { isScreenId, type Scenario, type ScreenId } from './screens'

/** Aktuálna adresa: / (výber scenára), /pp01/<obrazovka>, /pp02/<obrazovka>. */
export type Route = { scenario: Scenario | null; screen: ScreenId | null }

const base = import.meta.env.BASE_URL

function readRoute(): Route {
  const [first = '', second = ''] = window.location.pathname.slice(base.length).split('/').filter(Boolean)
  const scenario = first === 'pp01' || first === 'pp02' ? first : null
  const screen = scenario && isScreenId(second) ? second : null
  return { scenario, screen }
}

export function routePath(scenario: Scenario | null, screen?: ScreenId) {
  if (!scenario) return base
  return `${base}${scenario}${screen ? `/${screen}` : ''}`
}

/**
 * Jednoduchý router nad History API (bez ďalšej závislosti). Každá obrazovka má
 * vlastnú adresu, takže funguje aj tlačidlo Späť v prehliadači a obnovenie stránky.
 */
export function useRouter() {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const navigate = useCallback((scenario: Scenario | null, screen?: ScreenId, replace = false) => {
    const path = routePath(scenario, screen)
    if (replace) window.history.replaceState(null, '', path)
    else window.history.pushState(null, '', path)
    setRoute(readRoute())
  }, [])

  return { ...route, navigate }
}
