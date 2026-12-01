import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'
import { isEnabled } from '../../../utils/links'
import { contact } from '../../../data/pageContent'
import './QuickSearch.css'

// Quick enquiry bar — sends the visitor to /contact with the form pre-filled.
export default function QuickSearch() {
  const navigate = useNavigate()
  const [interest, setInterest] = useState('buying')
  const [location, setLocation] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const q = new URLSearchParams({ interest })
    if (location) q.set('location', location)
    navigate(`/contact?${q.toString()}`)
  }

  if (!isEnabled('/contact')) return null

  return (
    <form className="qs anim" style={{ '--d': '0.95s' }} onSubmit={submit} aria-label="Quick property enquiry">
      <div className="qs__field">
        <label htmlFor="qs-interest">I am interested in</label>
        <select id="qs-interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
          {contact.interests.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
        </select>
      </div>
      <div className="qs__field">
        <label htmlFor="qs-location">Preferred location</label>
        <select id="qs-location" value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="">Any location</option>
          {contact.locations.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      <button type="submit" className="qs__btn"><FaSearch aria-hidden="true" /> Find Opportunities</button>
    </form>
  )
}
