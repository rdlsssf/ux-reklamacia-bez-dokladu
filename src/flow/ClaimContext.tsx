import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { demoClaim, getProofOption, type ProofId } from '../data/mockData'
import { emptyUpload, type UploadState } from '../services/uploadService'
import type { Scenario } from './screens'

export type ClaimState = {
  product: string
  purchaseDate: string
  hasReceipt: 'yes' | 'no' | null
  receipt: UploadState
  proofType: ProofId | null
  /** Nahraté súbory pre každý typ dôkazu zvlášť – prepnutie možnosti nič nezmaže. */
  proofUploads: Partial<Record<ProofId, UploadState>>
  description: string
  photo: UploadState
  /** Používateľ prišiel zo zhrnutia cez „Zmeniť“ – po uložení sa tam vráti. */
  returnToSummary: boolean
  claimNumber: string | null
}

function initialClaim(scenario: Scenario): ClaimState {
  const base: ClaimState = {
    product: demoClaim.product,
    purchaseDate: demoClaim.purchaseDate,
    hasReceipt: null,
    receipt: emptyUpload,
    proofType: null,
    proofUploads: {},
    description: demoClaim.description,
    photo: emptyUpload,
    returnToSummary: false,
    claimNumber: null,
  }
  if (scenario === 'pp01') return base

  // PP02 začína v kroku 3 – kroky 1 a 2 sú vyplnené ako po prejdení PP01.
  const proof = getProofOption('vypis')!
  return {
    ...base,
    hasReceipt: 'no',
    proofType: 'vypis',
    proofUploads: { vypis: { status: 'success', fileName: proof.demoFile, attempts: 1 } },
  }
}

const storageKey = (scenario: Scenario) => `reklamacia-bez-dokladu:${scenario}`

/** Prerušené nahrávanie (napr. po obnovení stránky) sa vráti do pôvodného stavu. */
const settle = (upload: UploadState): UploadState =>
  upload.status === 'uploading' ? { ...upload, status: 'idle', fileName: undefined } : upload

function loadClaim(scenario: Scenario): ClaimState {
  try {
    const raw = window.sessionStorage.getItem(storageKey(scenario))
    if (!raw) return initialClaim(scenario)
    const saved = { ...initialClaim(scenario), ...(JSON.parse(raw) as Partial<ClaimState>) }
    return {
      ...saved,
      receipt: settle(saved.receipt),
      photo: settle(saved.photo),
      proofUploads: Object.fromEntries(
        Object.entries(saved.proofUploads).map(([key, upload]) => [key, settle(upload as UploadState)]),
      ),
    }
  } catch {
    return initialClaim(scenario)
  }
}

type Update = Partial<ClaimState> | ((previous: ClaimState) => Partial<ClaimState>)

type ClaimContextValue = {
  claim: ClaimState
  update: (patch: Update) => void
  reset: () => ClaimState
}

const ClaimContext = createContext<ClaimContextValue | null>(null)

/**
 * Stav reklamácie pre jeden scenár. Ukladá sa do sessionStorage, takže vyplnené
 * údaje neprídu nazmar pri chybe, návrate späť ani pri obnovení stránky.
 */
export function ClaimProvider({ scenario, children }: { scenario: Scenario; children: ReactNode }) {
  const [claim, setClaim] = useState<ClaimState>(() => loadClaim(scenario))

  useEffect(() => {
    window.sessionStorage.setItem(storageKey(scenario), JSON.stringify(claim))
  }, [scenario, claim])

  const update = useCallback((patch: Update) => {
    setClaim((previous) => ({ ...previous, ...(typeof patch === 'function' ? patch(previous) : patch) }))
  }, [])

  const reset = useCallback(() => {
    const fresh = initialClaim(scenario)
    setClaim(fresh)
    return fresh
  }, [scenario])

  return <ClaimContext.Provider value={{ claim, update, reset }}>{children}</ClaimContext.Provider>
}

export function useClaim() {
  const value = useContext(ClaimContext)
  if (!value) throw new Error('useClaim musí byť použitý vnútri ClaimProvider')
  return value
}
