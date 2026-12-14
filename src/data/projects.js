import ayaan1 from '../assets/images/projects/ayaan-enclave-1.jpg'
import ayaan2 from '../assets/images/projects/ayaan-enclave-2.jpg'
import nikiNight from '../assets/images/projects/niki-tower-night.jpg'
import nikiLake from '../assets/images/projects/niki-tower-lake-view.jpg'
import nikiConnect from '../assets/images/projects/niki-tower-connectivity.jpg'
import nikiVideo from '../assets/videos/niki-tower-progress.mp4'
import nikiVideoPoster from '../assets/images/projects/niki-tower-progress-poster.jpg'
import ragaiView from '../assets/images/projects/ragai-palace-view.jpg'
import ragaiFloor from '../assets/images/projects/ragai-palace-floor-plan.jpg'
import ragaiGround from '../assets/images/projects/ragai-palace-ground-plan.jpg'
import ajdeElevation from '../assets/images/projects/vasant-heights-ajde-elevation.jpg'
import ajdeView from '../assets/images/projects/vasant-heights-ajde-view.jpg'
import navapadaBrochure from '../assets/images/projects/vasant-heights-navapada-brochure.jpg'
import navapadaElevation from '../assets/images/projects/vasant-heights-navapada-elevation.jpg'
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
    gallery: [{ src: saiShakti, caption: 'Elevation' }],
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
  {
    id: 'vasant-heights-ajde',
    name: 'Vasant Heights, Ajde Gaon',
    image: ajdeElevation,
    gallery: [
      { src: ajdeElevation, caption: 'Elevation' },
      { src: ajdeView, caption: 'Building view' },
    ],
    details: [
      ['Project Name', 'Vasant Heights'],
      ['Location', 'Ajde Gaon, Dombivli.'],
      ['Project By', 'Baba Developer'],
      ['Civil Contract By', 'V J Pethani and Co.'],
      ['Building', 'Ground + 7 floors'],
      ['Completed In', '2022'],
    ],
    description: ['V J Pethani and Co. carried out the civil contract work for Vasant Heights at Ajde Gaon, a project by Baba Developer, completed in 2022.'],
  },
  {
    id: 'vasant-heights-navapada',
    name: 'Vasant Heights, Navapada',
    image: navapadaBrochure,
    gallery: [
      { src: navapadaBrochure, caption: 'Project brochure' },
      { src: navapadaElevation, caption: 'Elevation' },
    ],
    details: [
      ['Project Name', 'Vasant Heights'],
      ['Location', 'Navapada, Dombivli West.'],
      ['Project By', 'Trimurti Enterprises'],
    ],
    description: ['Vasant Heights at Navapada, Dombivli West, is a completed project by Trimurti Enterprises.'],
  },
]

// Entries with `details` get their own page at /projects/running/<id>.
// The others only say how many more projects are running in a location.
export const runningProjects = [
  {
    id: 'ayaan-enclave', location: 'Dombivli', interestLocation: 'Dombivli', count: 1,
    name: 'Ayaan Enclave',
    image: ayaan1,
    text: 'Ongoing project by Friends Developers at Sonarpada, Dombivli East.',
    details: [
      ['Project Name', 'Ayaan Enclave'],
      ['Location', 'Opposite Dombivli Nagarik Bank, Sonarpada, Dombivli East.'],
      ['Project By', 'Friends Developers'],
      ['Status', 'Running'],
    ],
    description: ['Ayaan Enclave is an ongoing project by Friends Developers, opposite Dombivli Nagarik Bank at Sonarpada, Dombivli East.'],
    gallery: [
      { src: ayaan1, caption: 'Front view' },
      { src: ayaan2, caption: 'Corner view' },
    ],
  },
  {
    id: 'omkar-urban-greens', location: 'Dombivli', interestLocation: 'Dombivli', count: 1,
    name: 'Omkar Urban Greens',
    image: ayreDay,
    text: 'Ongoing project at Rajaji Path, New Ayre Road, near Swaminarayan Temple, Dombivli East.',
    details: [
      ['Project Name', 'Omkar Urban Greens'],
      ['Location', 'Rajaji Path, New Ayre Road, near Swaminarayan Temple, Dombivli East.'],
      ['Project By', 'Shree Vighnaharta Construction'],
      ['Civil Contract By', 'Shree Mahakaleshwar Construction LLP'],
      ['Status', 'Running'],
    ],
    description: ['Omkar Urban Greens is an ongoing project in Dombivli East, located on Rajaji Path, New Ayre Road, near Swaminarayan Temple.'],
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
    text: 'Civil contract by Ashapura Property Hub and project by CK Buildcon.',
    details: [
      ['Location', 'Malegaon, Neral.'],
      ['Project By', 'CK Buildcon'],
      ['Civil Contract By', 'Ashapura Property Hub Pvt. Ltd.'],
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
    text: 'Redevelopment project at Gograswadi, Dombivli. Civil contractor: Suvarna Laxmi Buildcon LLP.',
    details: [
      ['Project Name', 'New Sudeep CHS Ltd.'],
      ['Location', 'Gograswadi, Dombivli.'],
      ['Project Category', 'Redevelopment'],
      ['Civil Contractor', 'Suvarna Laxmi Buildcon LLP'],
      ['Planned Amenities', 'Swimming pool, gym, club house, working space and library, community hall, society office, kids’ play area, yoga space, open theatre, garden area and gazebo.'],
      ['Status', 'Running'],
    ],
    description: ['The redevelopment of New Sudeep CHS Ltd. at Gograswadi, Dombivli, has Suvarna Laxmi Buildcon LLP as its civil contractor.'],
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
  {
    id: 'niki-tower', location: 'Panvel', interestLocation: 'Panvel', count: 1,
    name: 'Niki Tower',
    image: nikiNight,
    text: 'Lake view and highway touch project in Panvel. 90% work complete.',
    details: [
      ['Project Name', 'Niki Tower'],
      ['Location', 'Panvel.'],
      ['Project By', 'MS Built Height LLP'],
      ['Civil Work By', 'Ashapura Property Hub Pvt. Ltd.'],
      ['Progress', '90% work complete (December 2026)'],
      ['Possession', 'In about 3 months (as of December 2026)'],
      ['Status', 'Running'],
    ],
    description: ['Niki Tower is a lake view and highway touch project in Panvel by MS Built Height LLP, with civil work by Ashapura Property Hub Pvt. Ltd.'],
    gallery: [
      { src: nikiNight, caption: 'Evening view' },
      { src: nikiLake, caption: 'Lake view and highway touch' },
      { src: nikiConnect, caption: 'Connectivity' },
    ],
    video: { src: nikiVideo, poster: nikiVideoPoster, caption: 'Current site progress (December 2026)' },
  },
]

export const imageDisclaimer = 'Images are artist’s impressions. Plans and amenities are indicative and subject to approvals and change.'

export const upcomingProjects = [
  {
    id: 'ragai-palace', location: 'Dombivli', interestLocation: 'Dombivli', count: 1,
    name: 'Ragai Palace',
    image: ragaiView,
    text: 'Upcoming project by Yashaswini Enterprises LLP at Navapada, Subhash Road, Dombivli West.',
    details: [
      ['Project Name', 'Ragai Palace'],
      ['Location', 'Navapada, Subhash Road, Dombivli West.'],
      ['Project By', 'Yashaswini Enterprises LLP'],
      ['Flats', '1st to 7th floor, 450 to 585 sq. ft. built-up area'],
      ['Commercial', 'Shops, offices and a godown on the ground floor'],
      ['Status', 'Upcoming'],
    ],
    description: ['Ragai Palace is an upcoming project by Yashaswini Enterprises LLP at Navapada, Subhash Road, Dombivli West.'],
    gallery: [
      { src: ragaiView, caption: 'Building view' },
      { src: ragaiFloor, caption: 'Typical floor plan (1st to 7th)' },
      { src: ragaiGround, caption: 'Ground floor plan' },
    ],
  },
  { id: 'dombivli', location: 'Dombivli', interestLocation: 'Dombivli', count: 1, image: null, text: 'One more upcoming project opportunity planned in Dombivli.' },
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
      'Alongside our real estate activities, Maa Ashapura Group and its group companies have completed civil contract works and building projects.',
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
    { id: 'upcoming', image: ragaiView, title: 'Upcoming Projects', count: sum(upcomingProjects), to: '/projects/upcoming' },
    { id: 'completed', image: saiShakti, title: 'Completed Projects', count: completedProjects.length, to: '/projects/completed' },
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

export const totalProjects = sum(runningProjects) + sum(upcomingProjects) + completedProjects.length

// Development potential already acquired by the Group, shown on the upcoming projects page.
export const proposedWork = {
  label: 'Future Proposed Work',
  heading: 'Acquired by Maa Ashapura Group',
  items: [
    { area: '2.50 lakh sq. ft.', type: 'Residential', location: 'Vangani' },
    { area: '1.65 lakh sq. ft.', type: 'Residential', location: 'Dombivli West' },
    { area: '36,000 sq. ft.', type: 'Commercial', location: 'Kalyan Shil Road' },
  ],
}
