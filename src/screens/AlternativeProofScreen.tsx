import { useState } from 'react'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { RadioGroup } from '../components/RadioGroup'
import { Screen } from '../components/Screen'
import { UploadCard } from '../components/UploadCard'
import { getProofOption, proofOptions } from '../data/mockData'
import { useClaim } from '../flow/ClaimContext'
import { useFlow, useFocusFirstError, useUpload } from '../flow/FlowContext'
import { emptyUpload } from '../services/uploadService'

/**
 * PP01-4a (pred nahratím) → PP01-4 (súbor nahratý) Alternatívny dôkaz.
 * Možnosti sú skutočná skupina prepínačov; súbor sa nahrá hneď po stlačení
 * „Nahrať …“ – bez medzikroku s potvrdením, ktorý mätol účastníkov testovania.
 */
export function AlternativeProofScreen() {
  const { claim, update } = useClaim()
  const { go, proceed } = useFlow()
  const upload = useUpload()
  const focusFirstError = useFocusFirstError()
  const [choiceError, setChoiceError] = useState<string>()
  const [uploadMissing, setUploadMissing] = useState(false)

  const option = getProofOption(claim.proofType)
  const current = (claim.proofType && claim.proofUploads[claim.proofType]) || emptyUpload

  const requireChoice = () => {
    const message = 'Vyberte, akým spôsobom preukážete kúpu.'
    setChoiceError(message)
    focusFirstError([message])
  }

  const startUpload = () => {
    if (!claim.proofType) return requireChoice()
    setUploadMissing(false)
    void upload({ kind: 'proof', proof: claim.proofType })
  }

  const submit = () => {
    if (!claim.proofType) return requireChoice()
    if (current.status !== 'success') {
      setUploadMissing(true)
      return focusFirstError([`Najprv nahrajte súbor: ${option!.label}.`])
    }
    proceed('vada')
  }

  const uploadLabel = option ? `Nahrať ${option.label.toLowerCase()}` : 'Nahrať súbor'

  const actions =
    current.status !== 'success'
      ? [
          <Button key="upload" icon="upload" loading={current.status === 'uploading'} onClick={startUpload}>
            {current.status === 'uploading' ? 'Nahrávam…' : uploadLabel}
          </Button>,
        ]
      : [
          <Button key="upload" variant="neutral" onClick={startUpload}>
            Nahrať iný súbor
          </Button>,
          <Button key="next" type="submit">
            {claim.returnToSummary ? 'Uložiť a späť na zhrnutie' : 'Ďalej'}
          </Button>,
        ]

  return (
    <Screen
      title="Alternatívny dôkaz"
      step={2}
      onBack={() => go('doklad')}
      backLabel="Späť na Dôkaz o kúpe"
      onSubmit={submit}
      actions={actions}
    >
      <RadioGroup
        legend="Preukážte kúpu iným spôsobom. Vyberte jeden:"
        name="proof"
        options={proofOptions}
        value={claim.proofType}
        onChange={(proofType) => {
          update({ proofType })
          setChoiceError(undefined)
          setUploadMissing(false)
        }}
        error={choiceError}
      />

      {option && <UploadCard title={option.label} icon="file" accept={option.accept} upload={current} />}

      {uploadMissing && current.status === 'idle' && (
        <Notification variant="danger">Najprv nahrajte súbor: {option?.label}.</Notification>
      )}
    </Screen>
  )
}
