import { AnnouncerProvider } from './components/Announcer'
import { Icon } from './components/Icon'
import { ClaimProvider } from './flow/ClaimContext'
import { ScenarioFlow } from './flow/ScenarioFlow'
import { routePath, useRouter } from './flow/useRouter'
import { scenarios, stepOf, steps, type ScreenId } from './flow/screens'
import { ScenarioPicker } from './screens/ScenarioPicker'

/** Priebeh krokov – na širokých obrazovkách vedľa formulára (na mobile ho nahrádza štítok „Krok x z 4“). */
function Progress({ screen }: { screen: ScreenId | null }) {
  const current = screen ? stepOf(screen) : undefined
  const finished = screen === 'prijata'
  return (
    <nav className="progress" aria-label="Priebeh reklamácie">
      <h2 className="progress__title">Priebeh reklamácie</h2>
      <ol className="progress__list">
        {steps.map(({ step, label }) => {
          const done = finished || (current !== undefined && step < current)
          const isCurrent = step === current
          return (
            <li
              key={step}
              className={`progress__item ${done ? 'progress__item--done' : ''} ${isCurrent ? 'progress__item--current' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span className="progress__number" aria-hidden="true">
                {done ? <Icon name="check" size={16} /> : step}
              </span>
              {label}
              {done && <span className="sr-only"> (hotovo)</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default function App() {
  const { scenario, screen, navigate } = useRouter()

  return (
    <AnnouncerProvider>
      <a className="skip-link" href="#obsah">
        Preskočiť na obsah
      </a>
      <header className="topbar">
        <p className="topbar__brand">
          <Icon name="file" /> Reklamácie
        </p>
        {scenario && (
          <p className="topbar__scenario">
            <span>
              Scenár {scenarios[scenario].code}: {scenarios[scenario].title}
            </span>
            <a
              className="topbar__link"
              href={routePath(null)}
              onClick={(event) => {
                event.preventDefault()
                navigate(null)
              }}
            >
              Zmeniť scenár
            </a>
          </p>
        )}
      </header>
      <main id="obsah" className={`layout ${scenario ? 'layout--flow' : ''}`}>
        {scenario && <Progress screen={screen} />}
        <div className="panel">
          {scenario ? (
            <ClaimProvider key={scenario} scenario={scenario}>
              <ScenarioFlow scenario={scenario} screen={screen} navigate={navigate} />
            </ClaimProvider>
          ) : (
            <ScenarioPicker onOpen={(id) => navigate(id)} />
          )}
        </div>
      </main>
    </AnnouncerProvider>
  )
}
