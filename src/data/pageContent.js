import siteConfig from './siteConfig'
import { totalProjects } from './projects'
import introImage from '../assets/images/projects/ayaan-enclave-1.jpg'

// Page-level copy for Home, About and Contact.
export const home = {
  hero: {
    badge: 'Self Redevelopment Services | Real Estate | Property Development | Civil Contracts | Infrastructure',
    heading: 'Building Trust. Creating Opportunities. Shaping Tomorrow.',
    subheading: 'More Than Business, A Bond for Life',
    description: 'Maa Ashapura Group is a business group that began its journey in 2014, committed to connecting property buyers, sellers, builders, and resellers with valuable real estate opportunities. With a focus on trust, transparency, and customer satisfaction, we strive to make every property journey smooth, informed, and rewarding.',
    primaryButton: { label: 'Explore Our Projects', to: '/projects/running' },
    secondaryButton: { label: 'Contact Us', to: '/contact' },
    stats: [
      { value: '2014', label: 'Established' },
      { value: String(totalProjects), label: 'Projects' },
      { value: '2', label: 'States (Maharashtra & Gujarat)' },
      { value: 'RERA', label: siteConfig.registrations },
      { value: '41000', label: 'Total Sq. Ft. Delivered as a Developer', grouped: true },
      { value: '96000', label: 'Total Sq. Ft. Delivered as a Contractor', grouped: true },
    ],
  },
  intro: {
    label: 'Who We Are',
    heading: 'Your Trusted Real Estate Partner – Maa Ashapura Group',
    paragraphs: [
      'Established in 2014, Maa Ashapura Group is a growing business family of approximately 15 companies, dedicated to providing reliable property solutions across Maharashtra and Gujarat. Registered under MCA, ROF, RERA and MSME, we work with builders, resellers, and individual property owners to bring diverse real estate opportunities to buyers.',
      'Our approach is built on transparency, professional guidance, and long-term relationships. Whether you are looking to purchase a new property, sell an existing one, explore upcoming developments, or collaborate on real estate opportunities, Maa Ashapura Group is committed to supporting you at every step.',
    ],
    button: { label: 'Know More About Us', to: '/about' },
    image: introImage,
    imageAlt: 'Ayaan Enclave, a project by Friends Developers in Dombivli East',
    card: { big: '2014', small: 'Since' },
  },
  cta: {
    heading: 'Looking for the Right Property Opportunity?',
    description: 'Whether you are planning to buy, sell, or explore real estate opportunities, Maa Ashapura Group is here to help you make informed decisions.',
    buttonLabel: 'Get In Touch With Us',
    to: '/contact',
  },
}

export const about = {
  banner: { heading: 'About Maa Ashapura Group', subheading: 'Rooted in Faith. United by Trust. Driven by a Shared Dream.' },
  mission: {
    title: 'Our Mission',
    paragraphs: ['Our mission is to simplify the real estate experience by connecting buyers, sellers, builders, and resellers through reliable property solutions. We aim to deliver professional guidance, transparent communication, and dedicated support while building lasting relationships with our clients and business partners.'],
  },
  marketing: {
    label: 'How We Work',
    heading: 'Our Marketing Philosophy',
    subheading: 'Connecting Properties With the Right Opportunities.',
    paragraphs: [
      'Our marketing philosophy is rooted in trust, transparency, and collaboration. We work closely with builders, developers, resellers, and individual property owners to promote a diverse range of real estate opportunities.',
      'We understand that every property has unique features and every buyer has different expectations. Our approach focuses on understanding these requirements and presenting suitable property options through effective online and offline marketing strategies.',
      'By combining market understanding, professional coordination, and customer-focused communication, we aim to create meaningful connections between property owners and potential buyers.',
      'Our goal is not just to facilitate property transactions but also to develop long-term relationships built on reliability and mutual growth.',
    ],
  },
}

export const services = {
  banner: { heading: 'Our Real Estate Services', subheading: 'Complete Property Solutions Designed Around Your Needs.' },
}

export const contact = {
  banner: { heading: "Let's Connect and Build Opportunities Together.", subheading: 'Your Property Goals Deserve the Right Guidance.' },
  intro: [
    'Whether you are looking to purchase a property, sell your existing property, collaborate on a real estate project, or explore business opportunities, Maa Ashapura Group is ready to connect with you.',
    'Get in touch with our team to discuss your requirements and discover how we can assist you.',
  ],
  formHeading: 'Send Us Your Inquiry',
  interests: [
    { value: 'buying', label: 'Buying a Property' },
    { value: 'selling', label: 'Selling a Property' },
    { value: 'builder', label: 'Builder Collaboration' },
    { value: 'reseller', label: 'Reseller Collaboration' },
    { value: 'civil', label: 'Civil Contract / Tender' },
    { value: 'general', label: 'General Inquiry' },
  ],
  locations: ['Dombivli', 'Neral', 'Panvel', 'Vangani', 'Vashi', 'Other'],
  band: {
    heading: "Let's Grow Together",
    text: 'Are you a builder, developer, reseller, or property owner looking for a reliable real estate partner? Connect with Maa Ashapura Group to explore collaboration and business opportunities.',
    buttonLabel: 'Contact Our Team',
  },
}

export const process = {
  label: 'How It Works',
  heading: 'A Simple, Transparent Process',
  subheading: 'From the first conversation to the final handover, we keep every step clear.',
  steps: [
    { title: 'Share Your Requirement', text: 'Tell us what you are looking for — location, budget, property type or collaboration interest.' },
    { title: 'We Shortlist Options', text: 'We match your needs with suitable projects and property opportunities from our network.' },
    { title: 'Site Visits & Guidance', text: 'We coordinate property visits and help you compare options with clear, honest information.' },
    { title: 'Documentation & Closure', text: 'Our team supports documentation coordination and communication until the transaction is complete.' },
  ],
}

export const faqs = {
  label: 'FAQ',
  heading: 'Frequently Asked Questions',
  items: [
    { q: 'Which locations do you work in?', a: 'We work across Maharashtra and Gujarat, with running and upcoming projects in Dombivli, Neral, Panvel, Vangani and Vashi.' },
    { q: 'Can I sell my property through Maa Ashapura Group?', a: 'Yes. Our individual selling plan uses online and offline marketing to connect your property with potential buyers. Visit the Services page or contact us to list your property.' },
    { q: 'Do you collaborate with builders and resellers?', a: 'Yes. We work with builders, developers and resellers to promote projects and expand reach through professional coordination.' },
    { q: 'Do you handle civil contracts and tenders?', a: 'Yes. We undertake tender-based civil contract work in addition to our real estate activities.' },
    { q: 'How can I enquire about a project?', a: 'Use the Enquire Now button on any project card, or send us a message from the Contact page. Our team will get back to you shortly.' },
  ],
}

export const marquee = [
  'Dombivli', 'Neral', 'Panvel', 'Vangani', 'Vashi', 'Self Redevelopment', 'Civil Contracts',
  'Residential Sales', 'Property Marketing', 'Builder Collaboration', 'Reseller Network',
  'Infrastructure Development', 'Since 2014', 'MCA | ROF | RERA | MSME',
]
