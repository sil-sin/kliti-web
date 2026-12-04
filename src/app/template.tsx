import type { ReactNode } from 'react'

// `backwards` fill: once done the transform is gone, so fixed overlays inside still use the viewport
const Template = ({ children }: { children: ReactNode }) => (
  <div className="page-enter">{children}</div>
)

export default Template
