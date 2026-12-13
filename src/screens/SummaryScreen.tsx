import { useEffect, useState } from 'react'
import { useAnnounce } from '../components/Announcer'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { createClaimNumber, getProofOption } from '../data/mockData'
import { useClaim, type ClaimState } from '../flow/ClaimContext'
import { useFlow } from '../flow/FlowContext'
import type { ScreenId } from '../flow/screens'

type Row = { label: string; value: string; edit: ScreenId; complete: boolean }

function summaryRows(claim: ClaimState): Row[] {
  const option = getProofOption(claim.proofType)
  const proofUpload = claim.proofType ? claim.proofUploads[claim.proofType] : undefined
  const proof =
    claim.hasReceipt === 'yes'
      ? { value: `Pokladničný blok (${claim.receipt.fileName ?? 'nenahratý'})`, complete: claim.receipt.status === 'success' }
      : option && proofUpload?.status === 'success'
        ? { value: `${option.label} (${proofUpload.fileName})`, complete: true }
        : { value: 'Chýba dôkaz o kúpe', complete: false }

  return [
    { label: 'Produkt', value: claim.product, edit: 'produkt', complete: claim.product.trim() !== '' },
    { label: 'Dátum', value: claim.purchaseDate, edit: 'produkt', complete: claim.purchaseDate.trim() !== '' },
    { label: 'Dôkaz', value: proof.value, edit: 'doklad', complete: proof.complete },
    {
      label: 'Vada',
      value: `${claim.description.trim().replace(/\.$/, '')}, ${claim.photo.status === 'success' ? '1 fotografia' : 'bez fotografie'}`,
      edit: 'vada',
      complete: claim.description.trim() !== '' && claim.photo.status === 'success',
    },
  ]
}

const SUBMIT_DELAY_MS = 800

/** PP01-6 Zhrnutie */
export function SummaryScreen() {
  const { claim, update } = useClaim()
  const { go } = useFlow()
  const announce = useAnnounce()
  const [sending, setSending] = useState(false)

  // Po návrate zo „Zmeniť“ sa príznak zruší; odoslanú reklamáciu už nemožno odoslať znova.
  useEffect(() => {
    if (claim.claimNumber) go('prijata', true)
    else if (claim.returnToSummary) update({ returnToSummary: false })
  }, [claim.claimNumber, claim.returnToSummary, go, update])

  const rows = summaryRows(claim)
  const incomplete = rows.filter((row) => !row.complete)

  const edit = (screen: ScreenId) => {
    update({ returnToSummary: true })
    go(screen)
  }

  const send = () => {
    if (incomplete.length > 0) {
      announce(`Reklamáciu nemožno odoslať. Doplňte: ${incomplete.map((row) => row.label).join(', ')}.`, true)
      return
    }
    setSending(true)
    announce('Odosielam reklamáciu.')
    window.setTimeout(() => {
      update({ claimNumber: createClaimNumber() })
      go('prijata', true)
    }, SUBMIT_DELAY_MS)
  }

  return (
    <Screen
      title="Zhrnutie"
      step={4}
      onBack={() => go('vada')}
      backLabel="Späť na Vada a fotografia"
      actions={
        <Button onClick={send} loading={sending}>
          {sending ? 'Odosielam…' : 'Odoslať reklamáciu'}
        </Button>
      }
    >
      <p>Skontrolujte údaje pred odoslaním. Každú časť môžete zmeniť.</p>
      <dl className="summary">
        {rows.map((row) => (
          <div className="summary__row" key={row.label}>
            <div className="summary__content">
              <dt className="summary__label">{row.label}</dt>
              <dd className="summary__value">{row.value}</dd>
            </div>
            <Button variant="subtle" size="small" onClick={() => edit(row.edit)} aria-label={`Zmeniť – ${row.label}`}>
              Zmeniť
            </Button>
          </div>
        ))}
      </dl>
      {incomplete.length > 0 && (
        <Notification variant="danger">
          Pred odoslaním doplňte: {incomplete.map((row) => row.label).join(', ')}.
        </Notification>
      )}
    </Screen>
  )
}
