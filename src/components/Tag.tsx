import type { ReactNode } from 'react'

/** SDS Tag (secondary, neutral) – používa sa na označenie kroku. */
export function Tag({ children }: { children: ReactNode }) {
  return <p className="tag">{children}</p>
}
