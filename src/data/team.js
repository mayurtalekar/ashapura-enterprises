import { founders } from './group'

export const teamPage = {
  banner: { heading: 'Directors & Professionals', subheading: 'Our greatest asset will always be the people who stand beside us.' },
}

// To add a photo: import img from '../assets/images/name.jpg' and set image: img.
// A group is shown only when it has people. Person: { name: '', post: '', image: null }
export const teamGroups = [
  {
    heading: 'Our Founding Members',
    people: founders.map((name) => ({ name, post: 'Founding Member', image: null })),
  },
  { heading: 'Directors', people: [] },
  { heading: 'Professionals', people: [] },
]
