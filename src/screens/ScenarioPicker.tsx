import { useEffect, useRef } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { scenarios, type Scenario } from '../flow/screens'

/** Úvodná voľba scenára – každý scenár má aj vlastnú adresu /pp01 a /pp02. */
export function ScenarioPicker({ onOpen }: { onOpen: (scenario: Scenario) => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    document.title = 'Reklamácia bez dokladu – výber scenára'
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div className="picker">
      <h1 className="picker__title" ref={headingRef} tabIndex={-1}>
        Reklamácia tovaru bez pokladničného bloku
      </h1>
      <p>
        Implementovaný prototyp pre predmet UX. Vyberte scenár. Všetky údaje, súbory aj nahrávanie sú len lokálne
        simulované – nič sa neodosiela.
      </p>
      <div className="picker__list">
        {(Object.keys(scenarios) as Scenario[]).map((id) => {
          const scenario = scenarios[id]
          return (
            <Card key={id} title={`${scenario.code} – ${scenario.title}`}>
              <p className="card__text">{scenario.description}</p>
              <Button onClick={() => onOpen(id)} aria-label={`Spustiť scenár ${scenario.code} – ${scenario.title}`}>
                Spustiť {scenario.code}
              </Button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
