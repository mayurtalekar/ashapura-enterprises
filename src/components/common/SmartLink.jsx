import { Link } from 'react-router-dom'
import { isEnabled } from '../../utils/links'

// Renders a normal <Link>, or an inert (non-clickable) element when the page is not enabled yet.
export default function SmartLink({ to, children, className = '', ...rest }) {
  if (isEnabled(to)) return <Link to={to} className={className} {...rest}>{children}</Link>
  return <span className={`${className} is-disabled`} aria-disabled="true">{children}</span>
}
