import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Maa Ashapura Group` : 'Maa Ashapura Group | Real Estate, Civil Contracts & Infrastructure'
  }, [title])
}
