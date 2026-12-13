import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'

type FieldBase = {
  label: string
  value: string
  onChange: (value: string) => void
  /** Pomocný text pod popisom (napr. formát dátumu). */
  hint?: string
  error?: string
}

function describedBy(hintId: string, errorId: string, hint?: string, error?: string) {
  return [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined
}

function FieldMessages({ hint, hintId, error, errorId }: { hint?: string; hintId: string; error?: string; errorId: string }) {
  return (
    <>
      {hint && (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
    </>
  )
}

/** SDS Input Field s viditeľným popisom, nápovedou a chybovou hláškou. */
export function TextField({
  label,
  value,
  onChange,
  hint,
  error,
  ...props
}: FieldBase & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <FieldMessages hint={hint} hintId={hintId} error={error} errorId={errorId} />
      <input
        id={id}
        className="field__control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(hintId, errorId, hint, error)}
        {...props}
      />
    </div>
  )
}

/** SDS Textarea Field. */
export function TextareaField({
  label,
  value,
  onChange,
  hint,
  error,
  ...props
}: FieldBase & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'>) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <FieldMessages hint={hint} hintId={hintId} error={error} errorId={errorId} />
      <textarea
        id={id}
        className="field__control field__control--textarea"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(hintId, errorId, hint, error)}
        rows={3}
        {...props}
      />
    </div>
  )
}
