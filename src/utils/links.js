import siteConfig from '../data/siteConfig'

// A route is clickable only if it is listed in siteConfig.enabledPaths.
export function isEnabled(to = '') {
  const path = to.split('?')[0].split('#')[0]
  return siteConfig.enabledPaths.includes(path)
}
