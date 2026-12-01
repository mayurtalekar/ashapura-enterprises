import { Link } from 'react-router-dom'
import { isEnabled } from '../../../utils/links'
import './Button.css'

// variant: primary | outline | dark | outline-dark. Use `to` for routes, `href` for external/tel links.
export default function Button({ variant = 'primary', to, href, children, className = '', ...rest }) {
  const cls = `btn btn--${variant} ${className}`
  if (to && !isEnabled(to)) return <span className={`${cls} is-disabled`} aria-disabled="true">{children}</span>
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}
