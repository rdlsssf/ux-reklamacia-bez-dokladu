import { useId } from 'react'

export type RadioOption<T extends string> = { value: T; label: string; description?: string }

type RadioGroupProps<T extends string> = {
  legend: string
  name: string
  options: RadioOption<T>[]
  value: T | null
  onChange: (value: T) => void
  error?: string
}

/**
 * SDS Radio Field ako skutočná skupina natívnych prepínačov vo fieldsete:
 * šípky menia výber, Tab presúva fokus do/zo skupiny, legend je popis skupiny.
 */
export function RadioGroup<T extends string>({ legend, name, options, value, onChange, error }: RadioGroupProps<T>) {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <fieldset
      className={`radio-group ${error ? 'radio-group--error' : ''}`}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="radio-group__legend">{legend}</legend>
      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
      {options.map((option) => {
        const optionId = `${id}-${option.value}`
        return (
          <div className="radio" key={option.value}>
            <input
              id={optionId}
              className="radio__input"
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              aria-describedby={option.description ? `${optionId}-desc` : undefined}
            />
            <label className="radio__label" htmlFor={optionId}>
              {option.label}
              {option.description && (
                <span className="radio__description" id={`${optionId}-desc`}>
                  {option.description}
                </span>
              )}
            </label>
          </div>
        )
      })}
    </fieldset>
  )
}
