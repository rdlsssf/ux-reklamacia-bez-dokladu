import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

type Announce = (message: string, assertive?: boolean) => void

const AnnouncerContext = createContext<Announce>(() => {})

export const useAnnounce = () => useContext(AnnouncerContext)

/**
 * Trvalé aria-live oblasti (polite pre stav, assertive pre chyby). Musia existovať
 * v DOM ešte pred zmenou textu, inak ich čítačky obrazovky nemusia oznámiť.
 */
export function AnnouncerProvider({ children }: { children: ReactNode }) {
  const [polite, setPolite] = useState('')
  const [assertive, setAssertive] = useState('')
  const timer = useRef<number | undefined>(undefined)

  const announce = useCallback<Announce>((message, isAssertive = false) => {
    setPolite('')
    setAssertive('')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => (isAssertive ? setAssertive : setPolite)(message), 120)
  }, [])

  return (
    <AnnouncerContext.Provider value={announce}>
      {children}
      <div className="sr-only" role="status" aria-live="polite">
        {polite}
      </div>
      <div className="sr-only" role="alert" aria-live="assertive">
        {assertive}
      </div>
    </AnnouncerContext.Provider>
  )
}
