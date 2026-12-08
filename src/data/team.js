import { companies } from './companies'
import { founders } from './group'

export const teamPage = {
  banner: { heading: 'Directors & Professionals', subheading: 'Our greatest asset will always be the people who stand beside us.' },
}

// Photos, keyed by the name shown on the card. Add them like this:
//   import viral from '../assets/images/team/viral-pethani.jpg'
//   const photos = { 'Mr. Viral Pethani': viral }
const photos = {}

const person = (name, post) => ({ name, post, image: photos[name] ?? null })

// founders have their own group, under these names in the company lists
const FOUNDERS_IN_COMPANIES = ['Viral J Pethani', 'Nitin J Mehta']
const FULL_NAMES = { 'D R Jadhav': 'Dinesh Ramesh Jadhav', 'Rushabh Shah': 'Rushabh Mahesh Shah' }
const POSTS = { 'Limited Company': 'Director', 'Partnership Firm': 'Partner', Proprietorship: 'Proprietor' }

// everyone named under a sister concern, with the posts they hold across companies
const posts = new Map()
companies.forEach((company) =>
  (company.people ?? []).forEach((listed) => {
    const name = FULL_NAMES[listed] ?? listed
    if (FOUNDERS_IN_COMPANIES.includes(name)) return
    posts.set(name, (posts.get(name) ?? new Set()).add(POSTS[company.type]))
  }),
)

// A group is shown only when it has people.
export const teamGroups = [
  { heading: 'Our Founding Members', people: founders.map((name) => person(name, 'Founding Member')) },
  { heading: 'Directors, Partners & Associates', people: [...posts].map(([name, held]) => person(name, [...held].join(' · '))) },
  { heading: 'Professionals', people: [] },
]
