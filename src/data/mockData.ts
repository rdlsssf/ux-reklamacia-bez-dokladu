/**
 * Lokálne simulované dáta prototypu. Neexistuje žiadny backend – všetko,
 * čo by inak prišlo zo servera (súbory, číslo reklamácie, lehota), je tu.
 */

export type ProofId = 'vypis' | 'karta' | 'email' | 'vernostna'

export type ProofOption = {
  value: ProofId
  label: string
  description: string
  /** Simulovaný súbor, ktorý sa „nahrá“ pre danú možnosť. */
  demoFile: string
  accept: string
}

export const proofOptions: ProofOption[] = [
  {
    value: 'vypis',
    label: 'Výpis z účtu',
    description: 'Riadok s platbou v e-shope alebo predajni',
    demoFile: 'vypis_marec.pdf',
    accept: 'PDF, JPG alebo PNG do 10 MB',
  },
  {
    value: 'karta',
    label: 'Potvrdenie platby kartou',
    description: 'Potvrdenie z platobného terminálu alebo bankovej aplikácie',
    demoFile: 'platba_kartou.png',
    accept: 'PDF, JPG alebo PNG do 10 MB',
  },
  {
    value: 'email',
    label: 'E-mail s objednávkou',
    description: 'Potvrdenie objednávky alebo faktúra z e-mailu',
    demoFile: 'objednavka_2026-03.pdf',
    accept: 'PDF, JPG alebo PNG do 10 MB',
  },
  {
    value: 'vernostna',
    label: 'Vernostná karta',
    description: 'Snímka nákupu z histórie vernostného programu',
    demoFile: 'vernostna_karta.jpg',
    accept: 'JPG alebo PNG do 10 MB',
  },
]

export const getProofOption = (id: ProofId | null) => proofOptions.find((option) => option.value === id)

export const receiptOptions = [
  { value: 'yes' as const, label: 'Áno, mám blok' },
  { value: 'no' as const, label: 'Nemám blok' },
]

/** Simulované súbory pre nahrávanie (prvý pokus môže zlyhať – pozri scenáre). */
export const demoFiles = {
  receipt: {
    invalid: 'blok.heic',
    valid: 'blok.jpg',
    accept: 'JPG, PNG alebo PDF do 10 MB',
  },
  photo: {
    invalid: 'IMG_2041.HEIC',
    valid: 'vada.jpg',
    accept: 'JPG alebo PNG do 10 MB',
  },
}

/** Ukážkové vyplnené údaje (rovnaké ako vo Figma prototype), používateľ ich môže prepísať. */
export const demoClaim = {
  product: 'Bezdrôtové slúchadlá XY-200',
  purchaseDate: '03/2026',
  description: 'Ľavé slúchadlo nehrá.',
}

export const claimResult = {
  deadline: 'do 30 dní',
  notice: 'O ďalšom postupe vás budeme informovať e-mailom.',
}

export const requirements = ['Produkt', 'Dátum nákupu', 'Dôkaz o kúpe', 'Fotografia vady']

/** Simulované číslo reklamácie v tvare R-2026-04817. */
export function createClaimNumber() {
  const serial = Math.floor(1000 + Math.random() * 89000)
  return `R-${new Date().getFullYear()}-${String(serial).padStart(5, '0')}`
}
