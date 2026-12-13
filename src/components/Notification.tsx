import type { ReactNode } from 'react'
import { Icon } from './Icon'

type Variant = 'positive' | 'danger' | 'neutral'

const icons = { positive: 'check-circle', danger: 'alert', neutral: 'info' } as const

/**
 * SDS Notification. Je len vizuálna – oznámenie pre čítačky obrazovky zabezpečuje
 * trvalá aria-live oblasť (Announcer), aby sa správa neprečítala dvakrát.
 */
export function Notification({ variant, children, id }: { variant: Variant; children: ReactNode; id?: string }) {
  return (
    <div className={`notification notification--${variant}`} id={id}>
      <Icon name={icons[variant]} />
      <div className="notification__text">{children}</div>
    </div>
  )
}
