// TODO: replace the remaining placeholder contact details below with real ones.
const siteConfig = {
  name: 'Maa Ashapura Group',
  slogan: 'More Than Business, A Bond for Life',
  registrations: 'Registered under MCA, ROF, RERA & MSME',
  tagline: 'Real Estate | Property Development | Civil Contracts | Infrastructure',
  established: 2014,
  description:
    'Established in 2014, Maa Ashapura Group is a real estate group registered under MCA, ROF, RERA and MSME, providing reliable property solutions across Maharashtra and Gujarat.',
  phone: '+91 98673 03037',
  whatsapp: '919867303037', // country code + number, digits only
  email: 'ashapuraenterprises8een@gmail.com',
  // Inbox that receives every Contact form submission, through FormSubmit (free).
  // Put the email (later FormSubmit's random alias for it) here. Empty = the form reports an error.
  formEmail: 'ashapuraenterprises8een@gmail.com',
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
  // Pages that are clickable. A page missing from this list is shown as a disabled link.
  enabledPaths: ['/', '/about', '/services', '/companies', '/team', '/projects/running', '/projects/completed', '/projects/upcoming', '/contact'],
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
