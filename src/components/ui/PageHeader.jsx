import './PageHeader.css'

/**
 * Renders a consistent page title and optional description/action.
 * @param {{title: string, description?: string, children?: import('react').ReactNode}} props
 * @returns {import('react').ReactElement}
 */
export default function PageHeader({ title, description, children }) {
  return (
    <header className="ui-page-header">
      <div className="ui-page-header__copy">
        <h1 className="ui-page-header__title">{title}</h1>
        {description && <p className="ui-page-header__description">{description}</p>}
      </div>
      {children && <div className="ui-page-header__action">{children}</div>}
    </header>
  )
}
