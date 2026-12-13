import { useCallback, useEffect, useMemo, type ReactElement } from 'react'
import { AcceptedScreen } from '../screens/AcceptedScreen'
import { AlternativeProofScreen } from '../screens/AlternativeProofScreen'
import { DefectScreen } from '../screens/DefectScreen'
import { IntroScreen } from '../screens/IntroScreen'
import { ProductScreen } from '../screens/ProductScreen'
import { ReceiptScreen } from '../screens/ReceiptScreen'
import { SummaryScreen } from '../screens/SummaryScreen'
import { useClaim } from './ClaimContext'
import { FlowProvider } from './FlowContext'
import { scenarios, type Scenario, type ScreenId } from './screens'

const screens: Record<ScreenId, () => ReactElement> = {
  uvod: IntroScreen,
  produkt: ProductScreen,
  doklad: ReceiptScreen,
  'alternativny-dokaz': AlternativeProofScreen,
  vada: DefectScreen,
  zhrnutie: SummaryScreen,
  prijata: AcceptedScreen,
}

type ScenarioFlowProps = {
  scenario: Scenario
  screen: ScreenId | null
  navigate: (scenario: Scenario | null, screen?: ScreenId, replace?: boolean) => void
}

/** Jeden scenár (PP01 alebo PP02): vyberie obrazovku podľa adresy a poskytne navigáciu. */
export function ScenarioFlow({ scenario, screen, navigate }: ScenarioFlowProps) {
  const { claim, update } = useClaim()

  // /pp01 bez obrazovky → štart scenára; potvrdenie bez odoslanej reklamácie → zhrnutie.
  const redirect = !screen ? scenarios[scenario].start : screen === 'prijata' && !claim.claimNumber ? 'zhrnutie' : null
  useEffect(() => {
    if (redirect) navigate(scenario, redirect, true)
  }, [redirect, scenario, navigate])

  const go = useCallback(
    (next: ScreenId, replace = false) => navigate(scenario, next, replace),
    [navigate, scenario],
  )

  const proceed = useCallback(
    (next: ScreenId) => {
      if (claim.returnToSummary) {
        update({ returnToSummary: false })
        go('zhrnutie')
      } else go(next)
    },
    [claim.returnToSummary, update, go],
  )

  const exit = useCallback(() => navigate(null), [navigate])

  const value = useMemo(() => ({ scenario, go, proceed, exit }), [scenario, go, proceed, exit])

  const current = redirect ?? screen!
  const Current = screens[current]
  return (
    <FlowProvider value={value}>
      <Current key={current} />
    </FlowProvider>
  )
}
