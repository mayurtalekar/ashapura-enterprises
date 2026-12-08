export const companiesPage = {
  banner: { heading: 'Our Sister Concern Companies', subheading: 'Many Companies. One Family. One Dream.' },
  intro: [
    'Maa Ashapura Group today comprises approximately 15 companies associated with various business activities.',
    'Each company brings its own expertise, opportunities and future development plans, while contributing towards the collective growth of the Group.',
  ],
}

const LIMITED = 'Limited Company'
const FIRM = 'Partnership Firm'
const PROPRIETOR = 'Proprietorship'

// Shown in this order. Leave out `type`, `location` or `people` when not known.
export const companies = [
  { name: 'Ashapura Property Hub Pvt. Ltd.', type: LIMITED, location: 'Dombivli', people: ['Jagdish M Pethani', 'Viral J Pethani'] },
  { name: 'Ashapura Enterprises', type: FIRM, location: 'Dombivli', people: ['Viral J Pethani', 'Nitin J Mehta'] },
  { name: 'Rang Avdhut Construction LLP', type: FIRM, location: 'Dombivli', people: ['Manish Bhoir', 'Viral J Pethani', 'Prashant Khona', 'Rushabh Shah', 'Nisar Khan'] },
  { name: 'Yashaswini Enterprises LLP', type: FIRM, location: 'Dombivli', people: ['Viral J Pethani', 'D R Jadhav'] },
  { name: 'Suvarna Laxmi Buildcon LLP', type: FIRM, location: 'Dombivli', people: ['Rushabh Shah', 'Nisar Khan', 'Viral J Pethani'] },
  { name: 'Friends Developers', type: PROPRIETOR, location: 'Dombivli', people: ['Nisar Khan'] },
  { name: 'MS Built Height LLP', type: FIRM, location: 'Thane', people: ['Nisar Khan', 'Maksood Chaudhari'] },
  { name: 'Anayah Builders and Developers Pvt. Ltd.', location: 'Thane' },
  { name: 'Anayah Built Height LLP', location: 'Thane' },
  { name: 'Anayah Realties', location: 'Navi Mumbai' },
  { name: 'V J Pethani and Co.', type: PROPRIETOR, location: 'Dombivli', people: ['Viral J Pethani'] },
  { name: 'Trimurti Enterprises', type: PROPRIETOR, location: 'Dombivli', people: ['Viral J Pethani'] },
  { name: 'Shree Mahakaleshwar Construction LLP', type: FIRM, location: 'Dombivli', people: ['Dr. Ritikesh Karsan Patil', 'Viral J Pethani'] },
  { name: 'Saindane Construction Pvt. Ltd.', type: LIMITED, location: 'Dombivli', people: ['Viral J Pethani', 'Vinay Saindane'] },
  { name: 'Shree Navnath Construction LLP', type: FIRM, people: ['Dinesh Ramesh Jadhav', 'Viral J Pethani', 'Pravin Uttamrao Kothwal', 'Amol Chavan', 'Nilesh Panchabhai'] },
  { name: 'RS07 Enterprises', type: PROPRIETOR, people: ['Rushabh Mahesh Shah'] },
  { name: 'Shree Construction', type: FIRM, people: ['Sameer Chavan', 'Viral J Pethani'] },
]

export const marketingPartner = {
  label: 'Marketing and Strategic Partnerships',
  heading: 'CPBM',
  subheading: 'Operated by',
  people: ['Nupraj Mishra', 'Yuvraj Mishra'],
}
