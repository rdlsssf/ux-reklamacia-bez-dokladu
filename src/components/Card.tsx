import type { ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

type CardProps = {
  title: string
  /** Úroveň nadpisu podľa štruktúry stránky (h2 pod nadpisom obrazovky). */
  headingLevel?: 2 | 3
  icon?: IconName
  variant?: 'stroke' | 'danger' | 'positive'
  children?: ReactNode
  className?: string
}

/** SDS Card (variant stroke). Horizontálne rozloženie, ak má ikonu. */
export function Card({ title, headingLevel = 2, icon, variant = 'stroke', children, className = '' }: CardProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <section className={`card card--${variant} ${icon ? 'card--horizontal' : ''} ${className}`.trim()}>
      {icon && (
        <span className="card__asset">
          <Icon name={icon} size={32} />
        </span>
      )}
      <div className="card__body">
        <Heading className="card__title">{title}</Heading>
        {children}
      </div>
    </section>
  )
}
