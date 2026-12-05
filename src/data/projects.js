import ayreDay from '../assets/images/projects/ayre-road-day.jpg'
import ayreEvening from '../assets/images/projects/ayre-road-evening.jpg'
import ayreNight from '../assets/images/projects/ayre-road-night.jpg'
import ayreNightEntrance from '../assets/images/projects/ayre-road-night-entrance.jpg'
import neralRowHouses from '../assets/images/projects/neral-row-houses.jpg'
import sudeepAmenities from '../assets/images/projects/new-sudeep-amenities-plan.jpg'
import sudeepFloors from '../assets/images/projects/new-sudeep-floor-1-6-plan.jpg'
import sudeepSeventh from '../assets/images/projects/new-sudeep-floor-7-plan.jpg'
import sudeepFront from '../assets/images/projects/new-sudeep-front.jpg'
import sudeepGround from '../assets/images/projects/new-sudeep-ground-plan.jpg'
import sudeepTerrace from '../assets/images/projects/new-sudeep-terrace-plan.jpg'
import sudeepView from '../assets/images/projects/new-sudeep-view.jpg'
import saiShakti from '../assets/images/projects/sai-shakti.jpg'

export const completedProjects = [
  {
    id: 'sai-shakti-chs',
    name: 'Sai Shakti CHS Ltd.',
    image: saiShakti,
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

// Entries with `details` get their own page at /projects/running/<id>.
// The others only say how many more projects are running in a location.
export const runningProjects = [
  {
    id: 'ayre-road', location: 'Dombivli', interestLocation: 'Dombivli', count: 1,
    name: 'New Ayre Road Project',
    image: ayreDay,
    text: 'Ongoing project at Rajaji Path, New Ayre Road, near Swaminarayan Temple, Dombivli East.',
    details: [
      ['Location', 'Rajaji Path, New Ayre Road, near Swaminarayan Temple, Dombivli East.'],
      ['Status', 'Running'],
    ],
    description: ['An ongoing project in Dombivli East, located on Rajaji Path, New Ayre Road, near Swaminarayan Temple.'],
    gallery: [
      { src: ayreDay, caption: 'Day view' },
      { src: ayreEvening, caption: 'Evening view' },
      { src: ayreNight, caption: 'Night view' },
      { src: ayreNightEntrance, caption: 'Night view with entrance' },
    ],
  },
  {
    id: 'neral-row-houses', location: 'Neral', interestLocation: 'Neral', count: 1,
    name: 'Malegaon Row Houses',
    image: neralRowHouses,
    text: 'Ongoing row house project in Neral.',
    details: [
      ['Location', 'Malegaon, Neral.'],
      ['Project Type', 'Row Houses'],
      ['Status', 'Running'],
    ],
    description: ['An ongoing row house project in Neral, offering an opportunity for customers exploring homes in developing locations.'],
    gallery: [{ src: neralRowHouses, caption: 'Front view' }],
  },
  {
    id: 'new-sudeep-chs', location: 'Dombivli', interestLocation: 'Dombivli', count: 1,
    name: 'New Sudeep CHS Ltd.',
    image: sudeepView,
    text: 'Redevelopment project at Gograswadi, Dombivli, executed by Suvarna Laxmi Buildcon LLP.',
    details: [
      ['Project Name', 'New Sudeep CHS Ltd.'],
      ['Location', 'Gograswadi, Dombivli.'],
      ['Project Category', 'Redevelopment'],
      ['Executed By', 'Suvarna Laxmi Buildcon LLP'],
      ['Planned Amenities', 'Swimming pool, gym, club house, working space and library, community hall, society office, kids’ play area, yoga space, open theatre, garden area and gazebo.'],
      ['Status', 'Running'],
    ],
    description: ['The redevelopment of New Sudeep CHS Ltd. at Gograswadi, Dombivli, is being executed by Suvarna Laxmi Buildcon LLP.'],
    gallery: [
      { src: sudeepView, caption: 'Perspective view' },
      { src: sudeepFront, caption: 'Front elevation' },
      { src: sudeepGround, caption: 'Ground floor plan' },
      { src: sudeepAmenities, caption: 'Ground floor amenities' },
      { src: sudeepFloors, caption: '1st to 6th floor plan' },
      { src: sudeepSeventh, caption: '7th floor plan' },
      { src: sudeepTerrace, caption: 'Terrace floor plan' },
    ],
  },
  { id: 'dombivli', location: 'Dombivli', interestLocation: 'Dombivli', count: 1, image: null, text: 'One more ongoing project opportunity in Dombivli, a growing residential destination with access to essential facilities and connectivity.' },
  { id: 'panvel', location: 'Panvel', interestLocation: 'Panvel', count: 1, image: null, text: 'We also have an ongoing project opportunity in Panvel, a developing real estate destination in the Navi Mumbai region.' },
]

export const imageDisclaimer = 'Images are artist’s impressions. Plans and amenities are indicative and subject to approvals and change.'

export const upcomingProjects = [
  { id: 'dombivli', location: 'Dombivli', interestLocation: 'Dombivli', count: 2, image: null, text: 'Two upcoming project opportunities planned in Dombivli.' },
  { id: 'vangani', location: 'Vangani', interestLocation: 'Vangani', count: 1, image: null, text: 'An upcoming project opportunity in Vangani, offering potential options for property buyers.' },
  { id: 'vashi', location: 'Vashi, Navi Mumbai', interestLocation: 'Vashi', count: 1, image: null, text: 'An upcoming project opportunity in Vashi, Navi Mumbai, a well-established residential and commercial destination.' },
  { id: 'panvel', location: 'Panvel, Navi Mumbai', interestLocation: 'Panvel', count: 1, image: null, text: 'One upcoming project opportunity in Panvel, a growing location in the Navi Mumbai region.' },
]

export const sum = (list) => list.reduce((t, p) => t + p.count, 0)

export const countByLocation = (list) =>
  Object.entries(list.reduce((totals, p) => ({ ...totals, [p.location]: (totals[p.location] || 0) + p.count }), {}))

export const projectPages = {
  running: {
    title: 'Running Projects',
    banner: { heading: 'Our Ongoing Projects', subheading: 'Discover Residential Opportunities Across Growing Locations.' },
    intro: ['Maa Ashapura Group is associated with ongoing real estate opportunities across Maharashtra. Our project portfolio includes developments in Dombivli, Neral, and Panvel, offering customers opportunities to explore properties in different locations.'],
    statusLabel: 'Running',
    buttonLabel: 'Enquire Now',
    interest: 'buying',
    items: runningProjects,
  },
  upcoming: {
    title: 'Upcoming Projects',
    banner: { heading: 'Upcoming Real Estate Projects', subheading: 'New Locations. New Opportunities. A Growing Future.' },
    intro: [
      'At Maa Ashapura Group, we continuously explore new real estate opportunities to expand our project portfolio and serve a wider range of customers.',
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
      'Alongside our real estate activities, Maa Ashapura Group has been involved in tender-based civil contract projects.',
      'Our completed project portfolio reflects our participation in construction-related activities and our commitment to professional project coordination.',
    ],
  },
}

export const projectsPreview = {
  label: 'Our Portfolio',
  heading: 'Explore Our Real Estate Projects',
  description: 'Discover our ongoing and upcoming real estate opportunities across key locations in Maharashtra. From residential developments to future investment opportunities, Maa Ashapura Group brings properties closer to your expectations.',
  categories: [
    { id: 'running', image: sudeepView, title: 'Running Projects', count: sum(runningProjects), to: '/projects/running' },
    { id: 'upcoming', title: 'Upcoming Projects', count: sum(upcomingProjects), to: '/projects/upcoming' },
    { id: 'completed', image: saiShakti, title: 'Completed Projects', count: sum(completedProjects.map(() => ({ count: 1 }))), to: '/projects/completed' },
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
