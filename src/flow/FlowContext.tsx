import { createContext, useCallback, useContext, type ReactNode } from 'react'
import { useAnnounce } from '../components/Announcer'
import { demoFiles, getProofOption, type ProofId } from '../data/mockData'
import { simulateUpload, type UploadState } from '../services/uploadService'
import { useClaim, type ClaimState } from './ClaimContext'
import { scenarios, type Scenario, type ScreenId } from './screens'

type FlowValue = {
  scenario: Scenario
  go: (screen: ScreenId, replace?: boolean) => void
  /** Pokračovať ďalej – ak používateľ prišiel zo zhrnutia, vráti sa tam. */
  proceed: (next: ScreenId) => void
  exit: () => void
}

const FlowContext = createContext<FlowValue | null>(null)

export function FlowProvider({ value, children }: { value: FlowValue; children: ReactNode }) {
  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>
}

export function useFlow() {
  const value = useContext(FlowContext)
  if (!value) throw new Error('useFlow musí byť použitý vnútri FlowProvider')
  return value
}

export type UploadTarget = { kind: 'receipt' } | { kind: 'photo' } | { kind: 'proof'; proof: ProofId }

const readUpload = (claim: ClaimState, target: UploadTarget): UploadState =>
  target.kind === 'proof'
    ? (claim.proofUploads[target.proof] ?? { status: 'idle', attempts: 0 })
    : claim[target.kind]

/**
 * Spustí simulované nahrávanie a priebežne zapisuje stav do reklamácie.
 * Ostatné vyplnené údaje sa pri chybe nemenia.
 */
export function useUpload() {
  const { claim, update } = useClaim()
  const { scenario } = useFlow()
  const announce = useAnnounce()

  return useCallback(
    async (target: UploadTarget) => {
      const current = readUpload(claim, target)
      if (current.status === 'uploading') return

      let fileName: string
      let accept: string
      let fail = false
      if (target.kind === 'proof') {
        const option = getProofOption(target.proof)!
        fileName = option.demoFile
        accept = option.accept
      } else {
        const files = demoFiles[target.kind]
        // Pokladničný blok: prvý pokus zlyhá (PP01-3b). Fotografia: prvý pokus zlyhá len v PP02.
        fail =
          current.attempts === 0 && (target.kind === 'receipt' || scenarios[scenario].photoFailsFirst)
        fileName = fail ? files.invalid : files.valid
        accept = files.accept
      }

      const write = (upload: UploadState) =>
        update((previous) =>
          target.kind === 'proof'
            ? { proofUploads: { ...previous.proofUploads, [target.proof]: upload } }
            : { [target.kind]: upload },
        )

      const attempts = current.attempts + 1
      write({ status: 'uploading', fileName, attempts })
      announce(`Nahrávam súbor ${fileName}.`)

      const result = await simulateUpload({ fileName, accept, fail })
      if (result.ok) {
        write({ status: 'success', fileName: result.fileName, attempts })
        announce(`Nahraté: ${result.fileName}.`)
      } else {
        write({ status: 'error', fileName: result.fileName, error: result.error, attempts })
        announce(`${result.error} Vaše vyplnené údaje zostali uložené.`, true)
      }
    },
    [claim, update, scenario, announce],
  )
}

/** Po neúspešnej validácii presunie fokus na prvé chybné pole a oznámi chybu. */
export function useFocusFirstError() {
  const announce = useAnnounce()
  return useCallback(
    (messages: string[]) => {
      if (messages.length === 0) return
      announce(messages.join(' '), true)
      window.requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(
          '[aria-invalid="true"], .radio-group--error input:checked, .radio-group--error input',
        )
        target?.focus()
      })
    },
    [announce],
  )
}
