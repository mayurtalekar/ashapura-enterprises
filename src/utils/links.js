import siteConfig from '../data/siteConfig'

// A route is clickable only if it, or its parent page, is listed in siteConfig.enabledPaths.
export function isEnabled(to = '') {
  const path = to.split('?')[0].split('#')[0]
  return siteConfig.enabledPaths.some((p) => path === p || (p !== '/' && path.startsWith(`${p}/`)))
}
