import type { UploadState } from '../services/uploadService'
import { Card } from './Card'
import type { IconName } from './Icon'
import { Notification } from './Notification'

type UploadCardProps = {
  title: string
  icon: IconName
  /** Povolené formáty, zobrazené pod nadpisom. */
  accept: string
  upload: UploadState
  /** Pri chybe pripomenúť, že vyplnené údaje sa nestratili (zistenie z testovania). */
  keepDataNotice?: boolean
}

/**
 * Jednotná karta nahrávania pre pokladničný blok, alternatívny dôkaz aj fotografiu vady.
 * Stav (prázdne / nahráva sa / chyba / nahraté) je vždy zobrazený rovnako.
 */
export function UploadCard({ title, icon, accept, upload, keepDataNotice = true }: UploadCardProps) {
  const variant = upload.status === 'error' ? 'danger' : upload.status === 'success' ? 'positive' : 'stroke'

  return (
    <div className="upload">
      <Card title={title} icon={upload.status === 'success' ? 'check-circle' : icon} variant={variant}>
        <p className="card__text">{accept}</p>
        {upload.status === 'uploading' && (
          <p className="upload__progress">
            <span className="spinner" aria-hidden="true" /> Nahrávam súbor {upload.fileName}…
          </p>
        )}
      </Card>

      {upload.status === 'error' && (
        <>
          <Notification variant="danger">{upload.error}</Notification>
          {keepDataNotice && <p className="text-secondary">Vaše vyplnené údaje zostali uložené.</p>}
        </>
      )}

      {upload.status === 'success' && <Notification variant="positive">Nahraté: {upload.fileName}</Notification>}
    </div>
  )
}
