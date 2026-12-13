import { useState } from 'react'
import { Button } from '../components/Button'
import { Screen } from '../components/Screen'
import { TextField } from '../components/TextField'
import { useClaim } from '../flow/ClaimContext'
import { useFlow, useFocusFirstError } from '../flow/FlowContext'

type Errors = { product?: string; purchaseDate?: string }

export function validateProduct(product: string, purchaseDate: string): Errors {
  const errors: Errors = {}
  if (product.trim().length < 2) errors.product = 'Zadajte názov produktu.'

  const match = /^(0[1-9]|1[0-2])\/(\d{4})$/.exec(purchaseDate.trim())
  if (!match) {
    errors.purchaseDate = 'Zadajte mesiac a rok v tvare MM/RRRR, napríklad 03/2026.'
  } else {
    const now = new Date()
    const [month, year] = [Number(match[1]), Number(match[2])]
    if (year > now.getFullYear() || (year === now.getFullYear() && month > now.getMonth() + 1)) {
      errors.purchaseDate = 'Dátum nákupu nemôže byť v budúcnosti.'
    } else if (year < now.getFullYear() - 10) {
      errors.purchaseDate = 'Skontrolujte rok nákupu.'
    }
  }
  return errors
}

/** PP01-2 Produkt a dátum */
export function ProductScreen() {
  const { claim, update } = useClaim()
  const { go, proceed } = useFlow()
  const focusFirstError = useFocusFirstError()
  const [errors, setErrors] = useState<Errors>({})

  const submit = () => {
    const found = validateProduct(claim.product, claim.purchaseDate)
    setErrors(found)
    if (Object.keys(found).length > 0) return focusFirstError(Object.values(found))
    proceed('doklad')
  }

  return (
    <Screen
      title="Produkt a dátum"
      step={1}
      onBack={() => go('uvod')}
      backLabel="Späť na úvod"
      onSubmit={submit}
      actions={<Button type="submit">{claim.returnToSummary ? 'Uložiť a späť na zhrnutie' : 'Ďalej'}</Button>}
    >
      <TextField
        label="Produkt"
        value={claim.product}
        onChange={(product) => update({ product })}
        error={errors.product}
        autoComplete="off"
      />
      <TextField
        label="Dátum nákupu (približne)"
        hint="Mesiac a rok, napríklad 03/2026. Presný deň netreba."
        value={claim.purchaseDate}
        onChange={(purchaseDate) => update({ purchaseDate })}
        error={errors.purchaseDate}
        inputMode="numeric"
        placeholder="MM/RRRR"
        autoComplete="off"
      />
    </Screen>
  )
}
