import { useState } from 'react'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { RadioGroup } from '../components/RadioGroup'
import { Screen } from '../components/Screen'
import { UploadCard } from '../components/UploadCard'
import { demoFiles, receiptOptions } from '../data/mockData'
import { useClaim } from '../flow/ClaimContext'
import { useFlow, useFocusFirstError, useUpload } from '../flow/FlowContext'

/**
 * PP01-3 Dôkaz o kúpe. Pri „Áno, mám blok“ sa zobrazí nahrávanie bloku:
 * PP01-3a (prázdne) → PP01-3b (chyba blok.heic) → PP01-3c (blok nahratý).
 */
export function ReceiptScreen() {
  const { claim, update } = useClaim()
  const { go, proceed } = useFlow()
  const upload = useUpload()
  const focusFirstError = useFocusFirstError()
  const [choiceError, setChoiceError] = useState<string>()
  const [uploadMissing, setUploadMissing] = useState(false)

  const { receipt } = claim
  const hasBlock = claim.hasReceipt === 'yes'

  const submit = () => {
    if (!claim.hasReceipt) {
      const message = 'Vyberte, či máte pokladničný blok.'
      setChoiceError(message)
      return focusFirstError([message])
    }
    if (claim.hasReceipt === 'no') return go('alternativny-dokaz')
    if (receipt.status !== 'success') {
      setUploadMissing(true)
      return focusFirstError(['Najprv nahrajte pokladničný blok, alebo zvoľte Nemám blok.'])
    }
    proceed('vada')
  }

  const startUpload = () => {
    setUploadMissing(false)
    void upload({ kind: 'receipt' })
  }

  const nextLabel = claim.returnToSummary && hasBlock ? 'Uložiť a späť na zhrnutie' : 'Ďalej'

  // Tlačidlo nahrávania má stály kľúč, aby po nahratí neprišlo o fokus z klávesnice.
  const actions = !hasBlock
    ? [
        <Button key="next" type="submit">
          {nextLabel}
        </Button>,
      ]
    : receipt.status !== 'success'
      ? [
          <Button key="upload" icon="upload" loading={receipt.status === 'uploading'} onClick={startUpload}>
            {receipt.status === 'error' ? 'Skúsiť znova' : receipt.status === 'uploading' ? 'Nahrávam…' : 'Nahrať blok'}
          </Button>,
        ]
      : [
          <Button key="upload" variant="neutral" onClick={startUpload}>
            Nahrať iný súbor
          </Button>,
          <Button key="next" type="submit">
            {nextLabel}
          </Button>,
        ]

  return (
    <Screen
      title="Dôkaz o kúpe"
      step={2}
      onBack={() => go('produkt')}
      backLabel="Späť na Produkt a dátum"
      onSubmit={submit}
      actions={actions}
    >
      <RadioGroup
        legend="Máte pokladničný blok?"
        name="receipt"
        options={receiptOptions}
        value={claim.hasReceipt}
        onChange={(hasReceipt) => {
          update({ hasReceipt })
          setChoiceError(undefined)
          setUploadMissing(false)
        }}
        error={choiceError}
      />

      {hasBlock && (
        <UploadCard title="Nahrať pokladničný blok" icon="upload" accept={demoFiles.receipt.accept} upload={receipt} />
      )}

      {hasBlock && uploadMissing && receipt.status === 'idle' && (
        <Notification variant="danger">Najprv nahrajte pokladničný blok, alebo zvoľte „Nemám blok“.</Notification>
      )}
    </Screen>
  )
}
