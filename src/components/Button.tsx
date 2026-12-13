import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** primary = hlavná akcia, neutral = vedľajšia akcia, subtle = textové tlačidlo (napr. Zmeniť). */
  variant?: 'primary' | 'neutral' | 'subtle'
  size?: 'medium' | 'small'
  icon?: IconName
  /** Počas simulovaného nahrávania/odosielania – tlačidlo je nedostupné a oznámi stav. */
  loading?: boolean
  children: ReactNode
}

/** SDS Button. Predvolene type="button", aby nedochádzalo k nechcenému odoslaniu formulára. */
export function Button({
  variant = 'primary',
  size = 'medium',
  icon,
  loading = false,
  type = 'button',
  className = '',
  children,
  onClick,
  ...props
}: ButtonProps) {
  // Počas načítania používame aria-disabled namiesto disabled, aby tlačidlo nestratilo fokus.
  return (
    <button
      type={loading ? 'button' : type}
      className={`button button--${variant} button--${size} ${className}`.trim()}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? undefined : onClick}
      {...props}
    >
      {loading ? <span className="spinner" aria-hidden="true" /> : icon && <Icon name={icon} />}
      {children}
    </button>
  )
}

/** SDS Icon Button – len ikona, preto povinný aria-label. */
export function IconButton({
  icon,
  label,
  onClick,
}: {
  icon: IconName
  label: string
  onClick: () => void
}) {
  return (
    <button type="button" className="icon-button" onClick={onClick} aria-label={label} title={label}>
      <Icon name={icon} />
    </button>
  )
}
