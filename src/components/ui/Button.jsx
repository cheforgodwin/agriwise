import './Button.css'

/**
 * Renders a styled action button.
 * @param {{children: import('react').ReactNode, variant?: 'primary' | 'secondary' | 'quiet', type?: 'button' | 'submit' | 'reset', disabled?: boolean, className?: string, onClick?: import('react').MouseEventHandler<HTMLButtonElement>}} props
 * @returns {import('react').ReactElement}
 */
export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
  onClick,
}) {
  return (
    <button
      className={`ui-button ui-button--${variant}${className ? ` ${className}` : ''}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
