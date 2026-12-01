import './Badge.css'

/**
 * Displays a compact status or category label.
 * @param {{children: import('react').ReactNode, tone?: 'neutral' | 'success' | 'warning' | 'danger', className?: string}} props
 * @returns {import('react').ReactElement}
 */
export default function Badge({ children, tone = 'neutral', className = '' }) {
  return <span className={`ui-badge ui-badge--${tone}${className ? ` ${className}` : ''}`}>{children}</span>
}
