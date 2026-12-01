import './Card.css'

/**
 * Renders a reusable content card.
 * @param {{children: import('react').ReactNode, className?: string}} props
 * @returns {import('react').ReactElement}
 */
export default function Card({ children, className = '' }) {
  return <article className={`ui-card${className ? ` ${className}` : ''}`}>{children}</article>
}
