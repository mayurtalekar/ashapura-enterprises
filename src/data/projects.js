export const completedProjects = [
  {
    id: 'sai-shakti-chs',
    name: 'Sai Shakti CHS Ltd.',
    image: null, // TODO: add a real photo, e.g. import img from '../assets/images/sai-shakti.jpg'
    details: [
      ['Project Name', 'Sai Shakti CHS Ltd.'],
      ['Location', 'Gandhi Nagar, Dombivli East, Maharashtra.'],
      ['Project By', 'Shree Laxmi Reality.'],
      ['Company', 'Ashapura Enterprises.'],
      ['Project Category', 'Tender-Based Civil Contract.'],
    ],
    description: [
      'Ashapura Enterprises was associated with the tender-based civil contract work for Sai Shakti CHS Ltd., located in Gandhi Nagar, Dombivli East. The project was by Shree Laxmi Reality.',
      'Through our involvement in civil contract activities, we continue to explore opportunities in construction and development-related projects.',
    ],
  },
]

export const runningProjects = [
  { id: 'dombivli', location: 'Dombivli', interestLocation: 'Dombivli', count: 3, image: null, text: 'We have three ongoing project opportunities in Dombivli, a growing residential destination with access to essential facilities and connectivity.' },
  { id: 'neral', location: 'Neral', interestLocation: 'Neral', count: 1, image: null, text: 'Our ongoing project presence in Neral offers another opportunity for customers exploring residential properties in developing locations.' },
  { id: 'panvel', location: 'Panvel', interestLocation: 'Panvel', count: 1, image: null, text: 'We also have an ongoing project opportunity in Panvel, a developing real estate destination in the Navi Mumbai region.' },
]

export const upcomingProjects = [
  { id: 'dombivli', location: 'Dombivli', interestLocation: 'Dombivli', count: 2, image: null, text: 'Two upcoming project opportunities planned in Dombivli.' },
  { id: 'vangani', location: 'Vangani', interestLocation: 'Vangani', count: 1, image: null, text: 'An upcoming project opportunity in Vangani, offering potential options for property buyers.' },
  { id: 'vashi', location: 'Vashi, Navi Mumbai', interestLocation: 'Vashi', count: 1, image: null, text: 'An upcoming project opportunity in Vashi, Navi Mumbai, a well-established residential and commercial destination.' },
  { id: 'panvel', location: 'Panvel, Navi Mumbai', interestLocation: 'Panvel', count: 1, image: null, text: 'One upcoming project opportunity in Panvel, a growing location in the Navi Mumbai region.' },
]

export const sum = (list) => list.reduce((t, p) => t + p.count, 0)

export const projectPages = {
  running: {
    title: 'Running Projects',
    banner: { heading: 'Our Ongoing Projects', subheading: 'Discover Residential Opportunities Across Growing Locations.' },
    intro: ['Ashapura Enterprises is associated with ongoing real estate opportunities across Maharashtra. Our project portfolio includes developments in Dombivli, Neral, and Panvel, offering customers opportunities to explore properties in different locations.'],
    statusLabel: 'Running',
    buttonLabel: 'Enquire Now',
    interest: 'buying',
    items: runningProjects,
  },
  upcoming: {
    title: 'Upcoming Projects',
    banner: { heading: 'Upcoming Real Estate Projects', subheading: 'New Locations. New Opportunities. A Growing Future.' },
    intro: [
      'At Ashapura Enterprises, we continuously explore new real estate opportunities to expand our project portfolio and serve a wider range of customers.',
      'Our upcoming projects are planned across prominent and developing locations in Maharashtra, including Dombivli, Vangani, Vashi, and Panvel.',
      'Stay connected with us for updates, project announcements, and upcoming property opportunities.',
    ],
    statusLabel: 'Upcoming',
    buttonLabel: 'Register Interest',
    interest: 'buying',
    items: upcomingProjects,
  },
  completed: {
    title: 'Completed Projects',
    banner: { heading: 'Our Completed Projects', subheading: 'Delivering Project Commitments Through Professional Coordination.' },
    intro: [
      'Alongside our real estate activities, Ashapura Enterprises has been involved in tender-based civil contract projects.',
      'Our completed project portfolio reflects our participation in construction-related activities and our commitment to professional project coordination.',
    ],
  },
}

export const projectsPreview = {
  label: 'Our Portfolio',
  heading: 'Explore Our Real Estate Projects',
  description: 'Discover our ongoing and upcoming real estate opportunities across key locations in Maharashtra. From residential developments to future investment opportunities, Ashapura Enterprises brings properties closer to your expectations.',
  categories: [
    { id: 'running', title: 'Running Projects', count: sum(runningProjects), to: '/projects/running' },
    { id: 'upcoming', title: 'Upcoming Projects', count: sum(upcomingProjects), to: '/projects/upcoming' },
    { id: 'completed', title: 'Completed Projects', count: sum(completedProjects.map(() => ({ count: 1 }))), to: '/projects/completed' },
  ],
  buttonLabel: 'View All Projects',
  buttonTo: '/projects/running',
}

// Approximate real coordinates, used to plot the "Where We Work" map.
export const presence = [
  { name: 'Dombivli', lat: 19.216, lon: 73.087, running: 3, upcoming: 2 },
  { name: 'Vashi', lat: 19.077, lon: 72.998, running: 0, upcoming: 1 },
  { name: 'Panvel', lat: 18.99, lon: 73.11, running: 1, upcoming: 1 },
  { name: 'Neral', lat: 19.03, lon: 73.32, running: 1, upcoming: 0 },
  { name: 'Vangani', lat: 19.09, lon: 73.3, running: 0, upcoming: 1 },
]

export const presenceContent = {
  label: 'Our Presence',
  heading: 'Where We Work',
  subheading: 'Running and upcoming projects across key growth locations of Maharashtra — serving buyers in Maharashtra and Gujarat.',
}
