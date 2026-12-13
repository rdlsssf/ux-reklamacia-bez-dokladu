import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Icon } from '../components/Icon'
import { Screen } from '../components/Screen'
import { requirements } from '../data/mockData'
import { useFlow } from '../flow/FlowContext'

/** PP01-1 Úvod reklamácie */
export function IntroScreen() {
  const { go, exit } = useFlow()

  return (
    <Screen
      title="Reklamácia"
      onBack={exit}
      backLabel="Späť na výber scenára"
      actions={<Button onClick={() => go('produkt')}>Začať reklamáciu</Button>}
    >
      <p className="screen__lead">Reklamácia tovaru</p>
      <p>Reklamáciu môžete podať aj bez pokladničného bloku.</p>
      <Card title="Čo budete potrebovať">
        <ul className="checklist">
          {requirements.map((item) => (
            <li key={item}>
              <span className="checklist__icon">
                <Icon name="check" size={16} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </Screen>
  )
}
