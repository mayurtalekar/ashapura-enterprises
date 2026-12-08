// TODO: replace all placeholder contact details below with real ones.
const siteConfig = {
  name: 'Maa Ashapura Group',
  slogan: 'More Than Business, A Bond for Life',
  registrations: 'Registered under MCA, ROF, RERA & MSME',
  tagline: 'Real Estate | Property Development | Civil Contracts | Infrastructure',
  established: 2014,
  description:
    'Established in 2014, Maa Ashapura Group is a real estate group registered under MCA, ROF, RERA and MSME, providing reliable property solutions across Maharashtra and Gujarat.',
  phone: '+91 XXXXX XXXXX', // TODO: replace
  whatsapp: '91XXXXXXXXXX', // TODO: replace (country code + number, digits only)
  email: 'info@ashapuraenterprises.com', // TODO: replace
  address: 'Dombivli, Maharashtra, India', // TODO: replace
  workingHours: 'Mon – Sat: 10:00 AM – 7:00 PM',
  // TODO: replace with the real Google Maps embed URL
  mapEmbedUrl:
    'https://www.google.com/maps?q=Dombivli+East,+Maharashtra,+India&output=embed',
  social: [
    // TODO: replace '#' with real profile URLs
    { label: 'Facebook', icon: 'facebook', url: '#' },
    { label: 'Instagram', icon: 'instagram', url: '#' },
    { label: 'LinkedIn', icon: 'linkedin', url: '#' },
    { label: 'YouTube', icon: 'youtube', url: '#' },
  ],
  // Pages that are clickable for now. Add '/about', '/services', '/projects/running', '/projects/completed',
  // '/projects/upcoming', '/contact' here when you are ready to open them up.
  enabledPaths: ['/', '/about', '/services', '/companies', '/team', '/projects/running', '/projects/completed', '/projects/upcoming'],
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Sister Concerns', path: '/companies' },
    { label: 'Our Team', path: '/team' },
    {
      label: 'Projects',
      path: '/projects',
      children: [
        { label: 'Completed Project', path: '/projects/completed' },
        { label: 'Running Project', path: '/projects/running' },
        { label: 'Upcoming Project', path: '/projects/upcoming' },
      ],
    },
  ],
  contactLink: { label: 'Contact Us', path: '/contact' },
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Sister Concerns', path: '/companies' },
    { label: 'Our Team', path: '/team' },
    { label: 'Contact', path: '/contact' },
  ],
  projectLinks: [
    { label: 'Completed', path: '/projects/completed' },
    { label: 'Running', path: '/projects/running' },
    { label: 'Upcoming', path: '/projects/upcoming' },
  ],
}

export default siteConfig
