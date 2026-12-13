import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { claimResult } from '../data/mockData'
import { useClaim } from '../flow/ClaimContext'
import { useFlow } from '../flow/FlowContext'

/**
 * PP01-7 Reklamácia prijatá. Šípka späť tu zámerne chýba – odoslanú reklamáciu
 * nemožno vrátiť do úprav; „Hotovo“ začne novú reklamáciu.
 */
export function AcceptedScreen() {
  const { claim, reset } = useClaim()
  const { go } = useFlow()

  const done = () => {
    reset()
    go('uvod')
  }

  return (
    <Screen title="Reklamácia prijatá" actions={<Button onClick={done}>Hotovo</Button>}>
      <Notification variant="positive">Reklamácia prijatá</Notification>
      <Card title="Číslo reklamácie:">
        <p className="result-value">{claim.claimNumber}</p>
      </Card>
      <Card title="Lehota na vybavenie:">
        <p>{claimResult.deadline}</p>
      </Card>
      <p>{claimResult.notice}</p>
    </Screen>
  )
}
