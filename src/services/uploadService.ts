/**
 * Simulované nahrávanie súborov. Nič sa neodosiela – po krátkom oneskorení
 * sa vráti úspech alebo chyba podľa toho, čo určí scenár.
 */

export type UploadStatus = 'idle' | 'uploading' | 'error' | 'success'

export type UploadState = {
  status: UploadStatus
  fileName?: string
  error?: string
  /** Počet pokusov o nahratie (scenár PP02 nechá prvý pokus zlyhať). */
  attempts: number
}

export const emptyUpload: UploadState = { status: 'idle', attempts: 0 }

export type UploadResult = { ok: true; fileName: string } | { ok: false; fileName: string; error: string }

type UploadRequest = {
  /** Názov simulovaného súboru, ktorý „vybral“ používateľ. */
  fileName: string
  /** Povolené formáty, napr. „JPG alebo PNG do 10 MB“ – použije sa v chybovej hláške. */
  accept: string
  /** Simulovať neplatný formát súboru (napr. HEIC z iPhonu). */
  fail: boolean
}

export const UPLOAD_DELAY_MS = 900

export function simulateUpload({ fileName, accept, fail }: UploadRequest): Promise<UploadResult> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      if (fail) {
        resolve({ ok: false, fileName, error: `Súbor ${fileName} nemožno nahrať. Použite ${accept}.` })
      } else {
        resolve({ ok: true, fileName })
      }
    }, UPLOAD_DELAY_MS)
  })
}
