export const person = {
  name: 'Rayhan Pervej',
  role: 'Software engineer',
  email: 'rayhanpervej12@gmail.com',
  linkedin: 'https://linkedin.com/in/rayhanpervej',
  github: 'https://github.com/Rayhan-Pervej',
  photo: '/images/profile/rayhan-formal.webp',
};

export type FieldId = 'education' | 'creators' | 'productivity' | 'hr' | 'gyms' | 'freelancers';

export interface Project {
  /** The tab it belongs to, which is also its link: /#education. */
  field: FieldId;
  fieldName: string;
  name: string;
  /** The problem and the answer, in one sentence. */
  line: string;
  about: string;
  status: string;
  /** Only for the ones anyone can open today. */
  url?: string;
  /** What a visitor should know before opening it. */
  urlNote?: string;
  image: { src: string; alt: string };
  /** For the closed part at the end of the story. */
  inside: string[];
  tools: string;
}

export interface Shot {
  title: string;
  text: string;
  src: string;
  alt: string;
}

/** The ones people can use today come first. */
export const projects: Record<FieldId, Project> = {
  education: {
    field: 'education',
    fieldName: 'Education',
    name: 'ChatIUB',
    line: 'Students spent too long hunting for simple answers, so I built one place to ask.',
    about: 'I built it on my own for students at Independent University, Bangladesh. It’s in beta.',
    status: 'In beta',
    url: 'https://chatiub.vercel.app',
    urlNote: 'The chat needs an IUB email. Anyone can read the ratings.',
    image: {
      src: '/images/projects/chatiub.webp',
      alt: 'The ChatIUB home page: ask about fees, find the best faculty and get study tips',
    },
    inside: [
      'Every question is searched twice, by meaning (FAISS) and by exact words (BM25), and the two rankings are merged.',
      'Gemini writes the answer from the pages that were found. If it reaches its limit, the same request goes to Groq.',
      'The finished answer is sent to the screen in small pieces, with its sources.',
      'The same account or browser can’t rate a teacher twice for the same course.',
    ],
    tools: 'Next.js, Python, Flask, PostgreSQL, FAISS, Redis, Celery and Gemini',
  },
  creators: {
    field: 'creators',
    fieldName: 'Creators',
    name: 'Mapimate',
    line: 'Animated maps without the hard software, made right in your browser.',
    about: 'It’s for anyone who makes videos. It’s free, with no sign-up and no watermark.',
    status: 'Free to use',
    url: 'https://mapimate.vercel.app',
    image: {
      src: '/images/projects/mapimate.webp',
      alt: 'A map in Mapimate, with a plane flying from Paris to Berlin above a timeline',
    },
    inside: [
      'One function draws every frame for both the preview and the export, so the two always match.',
      'Frames are drawn at exact moments, not in real time, so a slow computer still exports a smooth video.',
      'The browser has to encode one real frame before an export starts, so it fails early and not at 99%.',
      'More than 240 automated tests check the maps, routes and timing.',
    ],
    tools: 'Next.js, React, TypeScript, WebGL and WebCodecs',
  },
  productivity: {
    field: 'productivity',
    fieldName: 'Productivity',
    name: 'Wholeday',
    line: 'A to-do list can’t tell you what to do right now. This planner can.',
    about: 'It’s a Windows app for planning a whole day. I built it for my own daily use.',
    status: 'Built for my own use',
    image: {
      src: '/images/projects/wholeday-today-window.webp',
      alt: 'The Today tab in Wholeday: the whole day on a timeline, with what to do now and what comes next',
    },
    inside: [
      'A small Rust process works out reminders from the database, so they arrive even with the window closed.',
      'That process uses about 5 MB in the background.',
      'The plan is stored on the computer, with a backup every day.',
      '12 Rust tests and 44 TypeScript tests check the planning rules.',
    ],
    tools: 'Tauri, Rust, React, TypeScript and SQLite',
  },
  hr: {
    field: 'hr',
    fieldName: 'HR',
    name: 'Creative HR',
    line: 'HR software made for Bangladesh, for companies that have outgrown spreadsheets.',
    about: 'It’s for companies of 20 to 500 people. It’s in development, so no company uses it yet.',
    status: 'In development',
    image: {
      src: '/images/projects/creative-hr.webp',
      alt: 'The Creative HR dashboard: what needs attention, who came in today, leave left and the latest payslip',
    },
    inside: [
      'The assistant can only create drafts, and they pass the same checks as every other request.',
      'A decision, the leave balance and the audit record are saved together or not at all.',
      'Every read is limited to one company first, then to what the person’s role allows.',
      'More than 400 backend tests and 400 frontend tests check the rules.',
    ],
    tools: 'Next.js, TypeScript, Django, PostgreSQL, Celery, LangGraph and AWS Bedrock',
  },
  gyms: {
    field: 'gyms',
    fieldName: 'Gyms',
    name: 'GymFlow',
    line: 'Who paid? Who still owes? A notebook can’t say, so I built a system that can.',
    about: 'It’s for gyms in Bangladesh, with one branch or several. Version 1 is built. No gym uses it yet.',
    status: 'Version 1 is built',
    image: {
      src: '/images/projects/gymflow-home-screen.webp',
      alt: 'The GymFlow dashboard: income, total dues, who needs to renew and who owes the most',
    },
    inside: [
      'Each payment carries a request ID, so sending it twice still records it once.',
      'A query with no gym set raises an error, so one gym can’t see another’s records.',
      'One table decides what each role can do, and a test calls the API as every role.',
      'More than 750 backend tests check payments, roles and branches.',
    ],
    tools: 'React, TypeScript, Django, PostgreSQL and Celery',
  },
  freelancers: {
    field: 'freelancers',
    fieldName: 'Freelancers',
    name: 'FettleDesk',
    line: 'A desk for freelancers that stops jobs and payments getting lost in client chats.',
    about: 'It’s for freelancers whose clients send work on WhatsApp. It’s in development.',
    status: 'In development',
    image: {
      src: '/images/projects/fettledesk.webp',
      alt: 'The FettleDesk home screen: one late job to do now, money to collect and the next free day',
    },
    inside: [
      'It understands dates in English, Bangla and Banglish.',
      'Every record carries the time it last changed, so an old tab can’t overwrite newer work.',
      'Job numbers are given out one at a time for each client, so none is used twice.',
      '149 backend tests check jobs, payments and accounts.',
    ],
    tools: 'React, TypeScript, Django, PostgreSQL and Redis',
  },
};

/** Real videos exported from Mapimate. */
export const mapClips = [
  {
    name: 'Voyage',
    file: 'mapimate-voyage',
    alt: 'A container ship follows real sea routes across a globe',
    text: 'A container ship sails from Shanghai to Rotterdam along real sea routes. The camera follows it past Singapore and through the Suez Canal, while the distance counts up to 19,782 km.',
  },
  {
    name: 'Flight',
    file: 'mapimate-flight',
    alt: 'A plane flies from Paris to Berlin as each country lights up',
    text: 'The map zooms in from space, then France and Germany light up one after the other. A plane takes off from Paris and draws its path to Berlin, while the distance counts up to 877 km.',
  },
  {
    name: 'Battle',
    file: 'mapimate-battle',
    alt: 'The D-Day landings move across the English Channel',
    text: 'Five landing forces leave the south coast of England on 6 June 1944. Each arrow takes its country’s colour and crosses the Channel, until all five beaches in Normandy are marked.',
  },
];

/** Complete screens from the apps, with sample data. */
export const wholedayShots: Shot[] = [
  {
    title: 'Morning',
    text: 'See what’s already planned, then pick what matters most.',
    src: '/images/projects/wholeday-morning-window.webp',
    alt: 'Wholeday’s morning message, with everything already planned for the day',
  },
  {
    title: 'Daytime',
    text: 'Know what to do now, and what comes next.',
    src: '/images/projects/wholeday-daytime-window.webp',
    alt: 'Wholeday in the afternoon, with a design review marked as now and a report next',
  },
  {
    title: 'Evening',
    text: 'Look back at what you finished.',
    src: '/images/projects/wholeday-evening-window.webp',
    alt: 'A message that says nice work today, with three of three things done',
  },
];

export const gymflowShots: Shot[] = [
  {
    title: 'Who needs to renew',
    text: 'Every member, with days left and what they owe.',
    src: '/images/projects/gymflow-members-screen.webp',
    alt: 'The member list, with two memberships about to expire and four people who owe money',
  },
  {
    title: 'How each branch is doing',
    text: 'Members, income and unpaid dues, side by side.',
    src: '/images/projects/gymflow-branches-screen.webp',
    alt: 'Two branches compared, with their members, income this month and total dues',
  },
  {
    title: 'All of it in Bangla',
    text: 'Staff can work in Bangla or English.',
    src: '/images/projects/gymflow-bangla-screen.webp',
    alt: 'The GymFlow dashboard written in Bangla',
  },
];

/** What a student wants to know, and the part of ChatIUB that answers it. */
export const questions = [
  { ask: 'How much will my fees be?', place: 'Chat', gives: 'An answer that shows its source' },
  { ask: 'Who teaches this course well?', place: 'Teacher ratings', gives: 'What other students thought' },
  { ask: 'How should I study for this?', place: 'Course tips', gives: 'Advice from other students' },
];

/** Added up from the public ratings on chatiub.vercel.app on 26 December 2026. */
export const ratings = { total: 394, teachersRated: 165, teachersListed: 317, asOf: 'December 2026' };

export const creativeHrShots: Shot[] = [
  {
    title: 'Who came in today',
    text: 'See who’s in, who’s on leave and who hasn’t arrived.',
    src: '/images/projects/creative-hr-attendance.webp',
    alt: 'The attendance page in Creative HR, listing each employee with their status and check-in time',
  },
  {
    title: 'The month’s pay',
    text: 'Pay, deductions and totals for everyone, in one run.',
    src: '/images/projects/creative-hr-payroll.webp',
    alt: 'The December payroll page in Creative HR, with total earnings, deductions and net pay for 46 employees',
  },
  {
    title: 'Who to hire next',
    text: 'Every candidate, from applying to getting hired.',
    src: '/images/projects/creative-hr-hiring.webp',
    alt: 'The hiring page in Creative HR, listing candidates for one job with the stage each has reached',
  },
];

export const fettledeskShots: Shot[] = [
  {
    title: 'A message arrives',
    text: 'Paste it in, and the due date is found for you.',
    src: '/images/projects/fettledesk-inbox.webp',
    alt: 'The Inbox page in FettleDesk, with a client’s message and the due date found in it',
  },
  {
    title: 'The work gets done',
    text: 'Every job in one list, with late ones first.',
    src: '/images/projects/fettledesk-work.webp',
    alt: 'The Work page in FettleDesk, listing jobs as late, due today or due in the next seven days',
  },
  {
    title: 'The money comes in',
    text: 'What you earned, what was paid and who still owes you.',
    src: '/images/projects/fettledesk-money.webp',
    alt: 'The Money page in FettleDesk, with earned, received and owed amounts for each client',
  },
];

/** Newest role first, and the project in hand first. */
export const experience = {
  company: 'Shadhin Lab',
  about: 'A software company in Dhaka. I joined as an intern and stayed.',
  roles: [
    { title: 'Software Engineer L-1', when: 'May 2025 to now' },
    { title: 'Mobile app developer, intern', when: 'February to May 2025' },
  ],
  work: [
    {
      name: 'PWSP',
      what: 'Water billing for 500 to 1,000 buildings in Purbachal.',
      did: 'The water has to keep flowing, and so does everything behind it. I look after a system that is already running, work across its features and make the path from meter reading to bill to payment smoother for customers and staff.',
    },
    {
      name: 'AI Document, Record & Alert Management',
      what: 'One place for a company’s employee and client documents.',
      did: 'I built what runs behind the screens. Companies upload, organise, search and share their files, collect documents from people and decide who can open what. Email and Telegram warn them before a document expires. With AI search, staff ask a question in English or Bangla, like “Whose passport expires next month?”, and get the list.',
    },
    {
      name: 'Focusly',
      what: 'A browser extension that blocks distracting websites.',
      did: 'I built most of the system behind it, including sign-in and payments. On Premium and the free trial, it keeps blocked sites and focus sessions the same across browsers. It’s released on the Chrome Web Store.',
    },
    {
      name: 'NRB Family Support',
      what: 'A mobile app for Bangladeshis abroad and their families.',
      did: 'I built most of the app. People fill in a form that changes with the service they choose, pay online and follow each request, in Bangla or English. It’s released on Google Play.',
    },
  ],
};

export const skills = [
  {
    name: 'Websites',
    use: 'The screens people see and use, as in ChatIUB and Mapimate.',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'WebGL', 'WebCodecs'],
  },
  {
    name: 'Behind the screens',
    use: 'Sign-in, payments and reminders, as in Focusly and GymFlow.',
    tools: ['Python', 'Django', 'Flask', 'Celery', 'REST APIs', 'WebSockets'],
  },
  {
    name: 'Phone and desktop apps',
    use: 'NRB Family Support runs on phones, and Wholeday runs on Windows.',
    tools: ['Flutter and Dart for phones', 'Tauri and Rust for Windows'],
  },
  {
    name: 'Data',
    use: 'Keeping records correct and quick to find, as in PWSP and ChatIUB.',
    tools: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'FAISS for search'],
  },
  {
    name: 'AI features',
    use: 'Answers for students in ChatIUB, and help with leave, pay and hiring in Creative HR.',
    tools: ['LangGraph', 'LangChain', 'Gemini', 'AWS Bedrock'],
  },
  {
    name: 'Testing and release',
    use: 'Checking that it works, then releasing it, as in Mapimate and Focusly.',
    tools: ['Pytest', 'Vitest', 'Playwright', 'Docker', 'GitHub Actions', 'AWS'],
  },
];

interface Fact {
  title: string;
  text: string;
  link?: { label: string; url: string };
}

export const about: { story: string[]; facts: { name: string; items: Fact[] }[] } = {
  story: [
    'I like to own a product from start to finish: the screens people use and the system behind them.',
    'When I run into a problem, I hunt for a solution. If there isn’t a good one, I build it, because someone else probably needs it too.',
  ],
  facts: [
    {
      name: 'Education',
      items: [
        {
          title: 'BSc in Computer Science and Engineering',
          text: 'Independent University, Bangladesh (IUB), 2020\u00a0to\u00a02025',
        },
        {
          title: 'Higher Secondary Certificate (HSC), Science',
          text: 'Govt. Rajendra College, Faridpur, 2017\u00a0to\u00a02019',
        },
      ],
    },
    {
      name: 'Published research',
      items: [
        {
          title: 'A Critical Review on the Application and Innovation in Smart Fisheries',
          text: 'How AI and connected sensors can help fish farms. Written with six co-authors and published in Engineering Reports (Wiley) in 2026.',
          link: { label: 'Read the paper', url: 'https://doi.org/10.1002/eng2.70608' },
        },
      ],
    },
    {
      name: 'Awards at Techfest IUB',
      items: [
        { title: 'Champion, 2024', text: 'Built a remote-control car that won the campus Formula E race.' },
        { title: 'First runner-up, 2023', text: 'QuickBlood, which helps people find blood donors nearby.' },
        {
          title: 'First runner-up, also 2023',
          text: 'A student performance system, where I redesigned the screens and added charts.',
        },
      ],
    },
  ],
};
