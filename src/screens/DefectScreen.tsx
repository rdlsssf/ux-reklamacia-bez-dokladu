import { useState } from 'react'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { TextareaField } from '../components/TextField'
import { UploadCard } from '../components/UploadCard'
import { demoFiles } from '../data/mockData'
import { useClaim } from '../flow/ClaimContext'
import { useFlow, useFocusFirstError, useUpload } from '../flow/FlowContext'

/**
 * PP01-5 Vada a fotografia. V scenári PP02 prvý pokus o nahratie zlyhá:
 * PP02-1 Chyba (IMG_2041.HEIC, údaje zostali uložené) → „Skúsiť znova“ → PP02-2 Fotografia nahratá.
 */
export function DefectScreen() {
  const { claim, update } = useClaim()
  const { go, proceed } = useFlow()
  const upload = useUpload()
  const focusFirstError = useFocusFirstError()
  const [descriptionError, setDescriptionError] = useState<string>()
  const [photoMissing, setPhotoMissing] = useState(false)

  const { photo } = claim

  const submit = () => {
    const messages: string[] = []
    const tooShort = claim.description.trim().length < 5
    setDescriptionError(tooShort ? 'Opíšte vadu – stačí jedna veta.' : undefined)
    if (tooShort) messages.push('Opíšte vadu – stačí jedna veta.')
    if (photo.status !== 'success') {
      setPhotoMissing(true)
      messages.push('Nahrajte fotografiu vady.')
    }
    if (messages.length > 0) return focusFirstError(messages)
    proceed('zhrnutie')
  }

  const startUpload = () => {
    setPhotoMissing(false)
    void upload({ kind: 'photo' })
  }

  const actions =
    photo.status !== 'success'
      ? [
          <Button key="upload" icon="image" loading={photo.status === 'uploading'} onClick={startUpload}>
            {photo.status === 'error' ? 'Skúsiť znova' : photo.status === 'uploading' ? 'Nahrávam…' : 'Nahrať fotografiu'}
          </Button>,
        ]
      : [
          <Button key="upload" variant="neutral" onClick={startUpload}>
            Nahrať inú fotografiu
          </Button>,
          <Button key="next" type="submit">
            {claim.returnToSummary ? 'Uložiť a späť na zhrnutie' : 'Ďalej'}
          </Button>,
        ]

  const backToReceipt = claim.hasReceipt === 'yes'

  return (
    <Screen
      title="Vada a fotografia"
      step={3}
      onBack={() => go(backToReceipt ? 'doklad' : 'alternativny-dokaz')}
      backLabel={backToReceipt ? 'Späť na Dôkaz o kúpe' : 'Späť na Alternatívny dôkaz'}
      onSubmit={submit}
      actions={actions}
    >
      <TextareaField
        label="Opíšte vadu"
        value={claim.description}
        onChange={(description) => update({ description })}
        error={descriptionError}
      />

      <UploadCard title="Fotografia vady" icon="image" accept={demoFiles.photo.accept} upload={photo} />

      {photoMissing && photo.status === 'idle' && (
        <Notification variant="danger">Nahrajte fotografiu vady.</Notification>
      )}
    </Screen>
  )
}
