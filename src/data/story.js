import { activities, founders, professionals } from './group'

// About page: the Maa Ashapura Group story. In `body`, strings are paragraphs and arrays are bullet lists.
export const storyIntro = {
  label: 'Maa Ashapura Group',
  heading: 'Three Founders. One Dream. A Legacy in the Making.',
  paragraphs: [
    'From a dream shared by three individuals to a family united by trust.',
    'Some businesses begin with capital, some with opportunities, but a few are built on the foundations of faith, friendship, sacrifice, determination and unwavering trust.',
    'The story of Maa Ashapura Group is one such journey.',
  ],
}

export const chapters = [
  {
    period: '2014', title: 'The Beginning of a Dream',
    body: [
      'Every remarkable journey begins with a humble step.',
      'In 2014, while pursuing his college education and Chartered Accountancy studies, Mr. Viral Pethani ventured into the construction industry alongside his family’s established taxation and consultancy practice, which served more than 1,000 clients.',
      'With an initial capital of just ₹3 lakh, three individuals came together with a shared vision and established a partnership firm named Ashapura Enterprises.',
      'Our Founding Members',
      founders,
      'In the same year, the firm secured its first construction contract for a four-storey building, marking the beginning of an extraordinary entrepreneurial journey.',
      'Our resources were limited, but our ambitions were limitless. What we lacked in experience, we made up for with determination, hard work and belief in one another.',
      'Little did we know that this humble beginning would one day become the foundation of a growing business family.',
    ],
  },
  {
    period: '2015–2018', title: 'Building Our Identity',
    body: [
      'Through consistent hard work, dedication and commitment, Ashapura Enterprises gradually established its identity in the construction industry.',
      'Between 2015 and 2018, we successfully completed approximately five civil contracting projects.',
      'During this period, new professionals, associates and business partners joined our journey, bringing valuable experience, expertise and fresh opportunities.',
      'What began as a partnership between three individuals gradually evolved into a growing network of like-minded people.',
      'Every project strengthened our experience, and every new relationship strengthened our foundation.',
      'We were not just constructing buildings; we were building trust, relationships and our identity.',
    ],
  },
  {
    period: '2018–2020', title: 'Bigger Dreams and Difficult Lessons',
    body: [
      'In 2018, we decided to take a significant step forward by transitioning from civil contractors to independent real estate developers.',
      'With greater ambitions and a vision for the future, we undertook two independent building development projects.',
      'However, success is never a straight road.',
      'Certain partnerships that did not work out as expected, some unfortunate business decisions and unforeseen circumstances created significant challenges for the organisation.',
      'The outbreak of the COVID-19 pandemic in 2020 further intensified these difficulties. Projects came to a standstill, financial uncertainty increased, and years of hard work were brought to the brink of collapse.',
      'It was one of the most challenging chapters of our entrepreneurial journey.',
      'Yet, even during those difficult circumstances, we refused to abandon the dream that had brought us together.',
      'We accepted our mistakes, learned from our experiences and remained determined to rebuild.',
      'Some of our decisions may have been wrong, but our dream was never wrong.',
    ],
  },
  {
    period: '2020–2021', title: 'The Power of Togetherness',
    body: [
      'The pandemic tested not only our financial strength but also our patience, courage and relationships.',
      'At a time when the future appeared uncertain, several new individuals entered our journey.',
      'They believed in our potential when circumstances were against us. They extended their support, stood beside us during our struggles and helped us rebuild what we had worked so hard to create.',
      'Through collective efforts, determination and mutual support, we successfully completed our stalled projects.',
      'By the end of 2021, we had overcome the major challenges that had once threatened our existence.',
      'This difficult chapter taught us one of the most valuable lessons of our lives:',
      'Good times build businesses, but difficult times build families.',
      'The people who stood beside us were no longer merely business associates. They became an inseparable part of our journey, our struggles and our future.',
      'This was the turning point when Ashapura began evolving from a business organisation into a business family.',
    ],
  },
  {
    period: '2022–2026', title: 'From a Company to a Family',
    body: [
      'The year 2022 marked the beginning of a new chapter of growth, transformation and expansion.',
      'Since then, there has been no looking back.',
      'New opportunities emerged, new partnerships were established, new companies were formed and more individuals became part of our shared vision.',
      'What began with three founders and ₹3 lakh in capital has today evolved into a business family of more than 30 individuals, united by a common purpose.',
      'Maa Ashapura Group today comprises approximately 15 companies associated with various business activities, including:',
      activities.map((a) => a.title),
      'Each company brings its own expertise, opportunities and future development plans, while contributing towards the collective growth of the Group.',
      'Although our companies may have different partners, responsibilities and business objectives, we remain united by a shared vision, common values and mutual trust.',
      'Many Companies. One Family. One Dream.',
    ],
  },
  {
    period: '2024', title: 'Remembering a Founder, Honouring a Legacy',
    body: [
      'Every journey has moments that remain forever in our hearts.',
      'In 2024, we experienced the profound loss of one of our founding members, Late Mr. Ishwar Ukani.',
      'His absence created a void that no business achievement or financial success could ever fill.',
      'As one of the three individuals who laid the foundation of Ashapura Enterprises in 2014, his contribution will always remain an integral part of our history.',
      'The organisation we are building today is an extension of the dream that the three of us once shared.',
      'Although he is no longer physically present among us, his place in our journey will never be forgotten.',
      'Some people leave our lives, but the dreams we shared with them live on forever.',
      'Every milestone we achieve carries a part of that original dream.',
      'Our journey shall always remain a tribute to his memory and his contribution to the foundation of Maa Ashapura Group.',
    ],
  },
]

export const future = [
  {
    period: 'Our Strength', title: 'Our People',
    body: [
      'We believe that great organisations are not built by capital alone. They are built by talented individuals, meaningful relationships, shared responsibilities and collective determination.',
      'Today, our business family brings together a diverse team of professionals, including:',
      professionals,
      'Each individual contributes unique knowledge, professional expertise and experience towards the Group’s development.',
      'Our strength lies not merely in the properties we acquire, the projects we undertake or the businesses we establish.',
      'Our greatest asset will always be the people who stand beside us.',
    ],
  },
  {
    period: 'Our Growth', title: 'From ₹3 Lakh to a Million Square Feet of Possibilities',
    body: [
      'What started with an initial investment of just ₹3 lakh in 2014 has evolved into a growing business group with approximately one million square feet of proposed future development potential.',
      'Through strategic collaborations, civil contracts, real estate development opportunities, land development initiatives and business partnerships, we have established a strong foundation for future growth.',
      'However, we do not measure our success solely through financial figures, assets or the number of companies associated with us.',
      'Our true success lies in the trust we have earned, the relationships we have built and the opportunities we have created together.',
      'Our journey is a reminder that humble beginnings can lead to extraordinary possibilities when people work together with faith, courage and determination.',
    ],
  },
  {
    period: 'Vision 2030', title: 'The Next Chapter of Our Legacy',
    body: [
      'In 2014, three individuals came together to pursue a dream.',
      'Today, an entire business family stands together to pursue an even greater vision.',
      'Our ambition is to prepare the Group for an Initial Public Offering (IPO) by 2030, subject to the applicable regulatory requirements, approvals and market conditions.',
      'We aspire to build an institution recognised for its transparency, corporate governance, professional excellence, financial discipline and ethical business practices.',
      'Our vision extends beyond commercial success.',
      'We aim to create employment, empower individuals, encourage entrepreneurship, develop sustainable opportunities and contribute meaningfully to society.',
      'We are not simply building a business for today.',
      'We are building an institution for generations to come.',
    ],
  },
]

export const closing = {
  label: 'Maa Ashapura Group',
  heading: 'Our Faith. Our Family. Our Future.',
  paragraphs: [
    'The name Maa Ashapura represents much more than a corporate identity.',
    'It symbolises our faith, our inspiration, our values and our belief that every challenge carries the possibility of a new beginning.',
    'In 2014, three individuals shared a dream. In 2020, circumstances tested that dream. In 2021, the support of our people helped us rebuild it. Today, more than 30 individuals are carrying that dream forward together.',
    'We have experienced success and failure. We have faced uncertainty, overcome challenges, lost someone dear to us and found new relationships during the most difficult moments of our lives.',
    'These experiences have shaped not only our organisation but also our philosophy.',
    'For us, business is not merely about transactions, profits or financial achievements. It is about earning trust, standing together during difficult times and building relationships that last beyond generations.',
    'We remain grateful to every individual who believed in us, supported us and became part of our journey.',
    'Our story is far from complete.',
    'We are not just building companies. We are building a family, a future and a legacy.',
  ],
  signature: 'More Than Business. A Bond for Life.',
  tagline: 'Rooted in Faith. United by Trust. Driven by a Shared Dream.',
}
