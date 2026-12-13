/** Obrazovky prototypu a ich väzba na rámce vo Figma Design (stránka „Prototyp v2 (po testovaní)“). */

export type Scenario = 'pp01' | 'pp02'

export type ScreenId =
  | 'uvod' // PP01-1 Úvod reklamácie
  | 'produkt' // PP01-2 Produkt a dátum
  | 'doklad' // PP01-3 Dôkaz o kúpe (+ PP01-3a/3b/3c pri „Áno, mám blok“)
  | 'alternativny-dokaz' // PP01-4a / PP01-4 Alternatívny dôkaz
  | 'vada' // PP01-5 Vada a fotografia (+ PP02-1 chyba, PP02-2 nahraté)
  | 'zhrnutie' // PP01-6 Zhrnutie
  | 'prijata' // PP01-7 Reklamácia prijatá

export const screenIds: ScreenId[] = ['uvod', 'produkt', 'doklad', 'alternativny-dokaz', 'vada', 'zhrnutie', 'prijata']

export const isScreenId = (value: string): value is ScreenId => (screenIds as string[]).includes(value)

export const scenarios: Record<
  Scenario,
  { code: string; title: string; description: string; start: ScreenId; photoFailsFirst: boolean }
> = {
  pp01: {
    code: 'PP01',
    title: 'Reklamácia bez pokladničného bloku',
    description:
      'Hlavný scenár: zákazník nemá blok, kúpu preukáže výpisom z účtu alebo iným dôkazom, opíše vadu, nahrá fotografiu a odošle reklamáciu.',
    start: 'uvod',
    photoFailsFirst: false,
  },
  pp02: {
    code: 'PP02',
    title: 'Chyba pri nahrávaní fotografie',
    description:
      'Problémový scenár: kroky 1 a 2 sú už vyplnené, nahratie fotografie vo formáte HEIC zlyhá. Údaje zostanú uložené a po opakovanom pokuse reklamácia pokračuje.',
    start: 'vada',
    photoFailsFirst: true,
  },
}

/** Kroky pre ukazovateľ priebehu (úvod a potvrdenie nie sú kroky formulára). */
export const steps: { step: number; label: string; screens: ScreenId[] }[] = [
  { step: 1, label: 'Produkt a dátum', screens: ['produkt'] },
  { step: 2, label: 'Dôkaz o kúpe', screens: ['doklad', 'alternativny-dokaz'] },
  { step: 3, label: 'Vada a fotografia', screens: ['vada'] },
  { step: 4, label: 'Zhrnutie', screens: ['zhrnutie'] },
]

export const stepOf = (screen: ScreenId) => steps.find((item) => item.screens.includes(screen))?.step
