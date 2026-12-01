import './Input.css'

/**
 * Renders a labeled input with optional hint and validation message.
 * @param {{id: string, label: string, hint?: string, error?: string, className?: string} & import('react').InputHTMLAttributes<HTMLInputElement>} props
 * @returns {import('react').ReactElement}
 */
export default function Input({ id, label, hint, error, className = '', ...inputProps }) {
  const messageId = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className={`ui-field${className ? ` ${className}` : ''}`}>
      <label className="ui-field__label" htmlFor={id}>{label}</label>
      <input
        {...inputProps}
        className="ui-field__input"
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={messageId}
      />
      {hint && !error && <span className="ui-field__hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="ui-field__error" id={`${id}-error`} role="alert">{error}</span>}
    </div>
  )
}
