import './Table.css'

/**
 * Provides an accessible horizontal scroll region for tabular data.
 * @param {{children: import('react').ReactNode, label: string, className?: string}} props
 * @returns {import('react').ReactElement}
 */
export default function Table({ children, label, className = '' }) {
  return (
    <div className={`ui-table-region${className ? ` ${className}` : ''}`} role="region" aria-label={label} tabIndex="0">
      <table className="ui-table">{children}</table>
    </div>
  )
}
