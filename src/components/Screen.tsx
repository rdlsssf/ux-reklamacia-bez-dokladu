import { useEffect, useRef, type FormEvent, type ReactNode } from 'react'
import { IconButton } from './Button'
import { Tag } from './Tag'

type ScreenProps = {
  title: string
  /** Text tlačidla späť pre čítačky, napr. „Späť na Produkt a dátum“. */
  backLabel?: string
  onBack?: () => void
  step?: number
  children: ReactNode
  actions: ReactNode
  /** Ak je zadané, obrazovka je formulár a Enter v poli potvrdí hlavnú akciu. */
  onSubmit?: () => void
}

export const TOTAL_STEPS = 4

/**
 * Rozloženie obrazovky podľa Figma Design v2: hlavička so šípkou späť,
 * štítok kroku, obsah a akcie prichytené dole.
 * Po zmene obrazovky sa fokus presunie na nadpis (h1), aby čítačka oznámila novú obrazovku.
 */
export function Screen({ title, backLabel = 'Späť', onBack, step, children, actions, onSubmit }: ScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
    document.title = `${title} – Reklamácia bez dokladu`
  }, [title])

  const body = (
    <>
      <header className="screen__header">
        {onBack && <IconButton icon="back" label={backLabel} onClick={onBack} />}
        <h1 className="screen__title" ref={headingRef} tabIndex={-1}>
          {title}
        </h1>
      </header>
      <div className="screen__content">
        {step && (
          <Tag>
            Krok {step} z {TOTAL_STEPS}
          </Tag>
        )}
        {children}
      </div>
      <div className="screen__actions">{actions}</div>
    </>
  )

  if (!onSubmit) return <div className="screen">{body}</div>

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="screen" onSubmit={submit} noValidate>
      {body}
    </form>
  )
}
