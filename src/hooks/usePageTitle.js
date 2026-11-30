import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Ashapura Enterprises` : 'Ashapura Enterprises | Real Estate & Civil Contracts'
  }, [title])
}
