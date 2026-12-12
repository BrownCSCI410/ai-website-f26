import davidVassalluzzoPhoto from './assets/david-vassalluzzo.jpg'
import joanneDingPhoto from './assets/joanne-ding.jpg'
import johnLockwoodPhoto from './assets/john-lockwood.jpg'
import sydneyRondeauPhoto from './assets/sydney-rondeau.jpg'
import tyroneSerapioPhoto from './assets/tyrone-serapio.jpg'
import salmanAjiPhoto from './assets/salman-aji.png'
import mehdiAtmaniPhoto from './assets/mehdi-atmani.jpg'
import ashleyLuoPhoto from './assets/ashley-luo.jpg'
import myanNguyenPhoto from './assets/myan-nguyen.jpg'
import chickenPhoto from './assets/chicken.png'
import { lectureMaterialsForDate } from './lectureMaterials'

export const sections = [
  {
    id: 'about',
    number: '01',
    label: 'About',
    eyebrow: 'CSCI 0410 / CSCI 1411',
    title: 'CSCIO41O',
    body: "A broad coverage of core topics in AI as a prelude to students taking more in-depth AI courses later on. Students will study key AI models and machine learning, en route to building socially responsible AI.",
    meta: ['Prof. Amy Greenwald', 'Brown University', 'Fall 2026'],
    accent: '#f4c84a',
    action: 'Browse lectures',
  },
  {
    id: 'lectures',
    number: '02',
    label: 'Lectures',
    eyebrow: 'The course path',
    title: 'Lectures',
    body: 'The semester begins with classical search and logic, crosses probability and optimization, then builds toward supervised learning, deep learning, MDPs, reinforcement learning, clustering, and Monte Carlo tree search.',
    meta: ['Search + logic', 'Machine learning', 'Sequential decisions'],
    table: {
      variant: 'lectures',
      columns: ['Date', 'Lecture', 'Notes', 'Resources'],
      rows: [
        ['Welcome', '9/9', '-'],
        ['Uniformed Search', '9/11', '-'],
        ['Heuristic Search', '9/14', '-'],
        ['A* Search', '9/16', '-'],
        ['Adversarial Search', '9/18', '-'],
        ['Local Search', '9/21', '-'],
        ['Propositional Logic', '9/23', '-'],
        ['Satisfiability', '9/25', '-'],
        ['Constraint Satisfaction', '9/28', '-'],
        ['Continuous Optimization', '9/30', '-'],
        ['Continuous Optimization', '10/2', '-'],
        ['Constrained Optimization', '10/5', '-'],
        ['Constrained Optimization', '10/7', '-'],
        ['Midterm Review', '10/9', '-'],
        ['No Class', '10/12', '-'],
        ['Midterm 1', '10/14', '-'],
        ['Supervised Learning', '10/16', '-'],
        ['Bias Variance Tradeoff', '10/19', '-'],
        ['Linear Regression', '10/21', '-'],
        ['Decision Trees', '10/23', '-'],
        ['Logistic Regression', '10/26', '-'],
        ['Simple Perceptrons', '10/28', '-'],
        ['Multilayer Perceptrons', '10/30', '-'],
        ['Markov Processes', '11/2', '-'],
        ['Dynamic Programming', '11/4', '-'],
        ['Reinforcement Learning', '11/6', '-'],
        ['Midterm 2', '11/9', '-'],
        ['Markov Decision Processes', '11/11', '-'],
        ['Final Project: Go', '11/13', '-'],
        ['Monte Carlo Tree Search', '11/16', '-'],
        ['Bayesian Networks', '11/18', '-'],
        ['Naive Bayes', '11/20', '-'],
        ['No Class', '11/23', '-'],
        ['No Class', '11/25', '-'],
        ['No Class', '11/27', '-'],
        ['Guest Lecture', '11/30', '-'],
        ['Guest Lecture', '12/2', '-'],
        ['Guest Lecture', '12/4', '-'],
      ].map(([lecture, date]) => {
        const materials = lectureMaterialsForDate(date)
        return [
          date,
          lecture,
          materials.notes,
          materials.resources,
        ]
      }),
    },
    accent: '#7dc8ff',
    action: 'View assignments',
  },
  {
    id: 'homework',
    number: '03',
    label: 'Homework',
    title: 'Homework',
    table: {
      variant: 'homework',
      columns: ['Homework', 'Out', 'Due', 'Code Review Sign Up'],
      links: {
        'Homework 1: Uninformed Search': 'https://hackmd.io/@cs410/SkUv4EDuMx',
        'Homework 2: Informed Search': 'https://hackmd.io/@cs410/BJlyKEidMx',
        'Homework 3: Adversarial Search': 'https://hackmd.io/@cs410/BkrkfBDufx',
        'Homework 4: SAT': 'https://hackmd.io/@cs410/H1ir0BnOGl',
        'Homework 5: Constrained Optimization': 'https://hackmd.io/@cs410/Hy8COCNtMx',
        'Homework 6: Linear Regression': 'https://hackmd.io/@cs410/rytdSdu_Gx',
        'Homework 7: Neural Networks': 'https://hackmd.io/@cs410/rya8SnKdfx',
        'Homework 8: Reinforcement Learning': 'https://hackmd.io/@cs410/rJEZQliuMg',
        'Homework 9: Planning and Game Playing with LLMs': 'https://hackmd.io/@cs410/rJlc5BZ1Ql',
        'Final Project: Part 1': 'https://hackmd.io/@cs410/Bk2xOOfCfe',
        'Final Project: Part 2': 'https://hackmd.io/@cs410/BkHtuuMCGe',
        'Final Project: Part 3': 'https://hackmd.io/@cs410/Sk4audG0zx',
        
      },
      rows: [
        ['Homework 1: Uninformed Search', '9/10', '9/20', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1yRQ7LFGFHjIO5zOBgWR0DFeMewKpJ5fQsLQQNYnrDU8/edit?gid=1763574605#gid=1763574605' },
        ]],
        ['Homework 2: Informed Search', '9/15', '9/20', [
          { label: 'Sign up sheet (same as HW1)', href: 'https://docs.google.com/spreadsheets/d/1yRQ7LFGFHjIO5zOBgWR0DFeMewKpJ5fQsLQQNYnrDU8/edit?gid=1763574605#gid=1763574605' },
        ]],
        ['Homework 3: Adversarial Search', '9/23', '9/28', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1VzjQ6Yh4kBIsFnQgTwHn94Z8SkiwyHycIL5NwUZW3Hc/edit?usp=sharing' },
        ]],
        ['Homework 4: SAT', '9/29', '10/6', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1dgGZPnIGIECHIIiPK4DSC88KPKtJdY7BthS4ahsfiEA/edit?usp=sharing' },
        ]],
        ['Homework 5: Constrained Optimization', '10/15', '10/20', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1OUthU1hLgARyWykRacM17wyyinU2wrrltfqQMB4bhvE/edit?usp=sharing' },
        ]],
        ['Homework 6: Linear Regression', '10/21', '10/26', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1uODR46eR24CAAfLjDWoDRy-nSJkmR85DGM3d5tYoIsg/edit?usp=sharing' },
        ]],
        ['Homework 7: Neural Networks', '10/27', '11/3', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1QKklBgV0F18-F4Wer_J47YHB09wsNc5Ae-DFCprooAM/edit?usp=sharing' },
        ]],
        ['Homework 8: Reinforcement Learning', '11/10', '11/16', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1QJsCl3MxIeqAS1x6Tl77ZTE23wHKQdNVStlPAQALrY8/edit?usp=sharing' },
        ]],
        ['Final Project: Part 1', '11/18', '11/24', '-'],
        ['Final Project: Part 2', '11/20', '12/6', [
          { label: 'Sign up sheet (same as FP1)', href: 'https://docs.google.com/spreadsheets/d/1i7kKxkbvXQmetxAS1Xrtjri-FOmXFMMODq8UjMDI5OA/edit?usp=sharing' },
        ]],
        ['Homework 9: Planning and Game Playing with LLMs', '12/2', '12/7', [
          { label: 'Sign up sheet', href: 'https://docs.google.com/spreadsheets/d/1iBaDqJ8K1KNteUdMjAmjrXilbgPi70LVWEPB6PmtmpQ/edit?usp=sharing' },
        ]],
        ['Final Project: Part 3', '12/7', '12/14', '-'],
      ],
    },
    accent: '#ff7d5c',
    action: 'Find a discussion',
  },
  {
    id: 'discussion',
    number: '04',
    label: 'Discussion',
    eyebrow: 'Connect ideas to impact',
    title: 'Sections',
    body: 'Discussion sections pair assignment support with questions about AI policy, bias in data, automated decision-making, innovation, and fairness across groups.',
    meta: ['Slides + activities', 'Weekly quizzes', 'Assignment support'],
    table: {
      variant: 'discussion',
      columns: ['Topic', 'Materials', 'Date'],
      rows: [
        ['SRC: AI Policy', [
          { label: 'Slides', href: 'https://docs.google.com/presentation/d/1j1WQ3c1AQTwVDyozmuDwagp1jJgNCSspLbrULYe1Skw/edit?slide=id.g392a6d0ae78_0_5#slide=id.g392a6d0ae78_0_5' },
        ], '9/21 – 9/25'],
        ['Conceptual: HW1 and HW2', [
          { label: 'Slides', href: 'https://docs.google.com/presentation/d/1lwDC9P7wG3CRIWRV24FNicNuf39lNwfPodTBWtyg-4s/edit?usp=sharing' }, 
          { label: 'Solutions', href: 'https://docs.google.com/document/d/1ZVsrv-JN2FbDlu_BLuPyHIXNsuij0Ge3k8B4zBTnIx0/edit?usp=sharing '},
        ], '9/28 – 10/2'],
        ['SRC: Automated Decision-Making', [
          { label: 'Slides', href: 'https://docs.google.com/presentation/d/1SjSLDkv9_z2FS7AG8lUou3MzaEwloSHvXHuPIEVBm1g/edit?usp=sharing' },
        ], '10/5 – 10/9'],
        ['Conceptual: HW3 and HW4', [
          { label: 'Slides', href: 'https://docs.google.com/presentation/d/1vdnEZR2RUF2nQFEH67f4xFWMDauHAQVFXLdPJJUYZYc/edit?usp=sharing' },
          { label: 'Solutions', href: 'https://docs.google.com/document/d/1EG3bSdCcprBhRKcYUDYaPaDUqOqkGPhjL8L14spTFdk/edit?usp=sharing' },
        ], '10/12 – 10/16'],
        ['SRC: Acceleration and Deceleration', [
          { label: 'Slides', href: 'https://docs.google.com/presentation/d/1LhQAbvPo0yIzfaMqIOg4Q79BO0R5B5SIh2bTFZ5KEc4/edit?usp=sharing' },
        ], '10/19 – 10/23'],
        ['Conceptual: HW5 and HW6', [
          { label: 'Slides', href: 'https://docs.google.com/presentation/d/1mfq2JQBsMiBed9A8mGL0UaDzAnygNggiVJzyybaFUPA/edit?usp=sharing'},
          { label: 'Solutions', href: 'https://docs.google.com/document/d/1BgEtRuIXBvGBvbIs73TQ1oXpjmp-7T-c_9WwWLhAYzw/edit?usp=sharing'},
        ], '10/26 – 10/30'],
        ['Conceptual: HW7', [
          { label: 'Slides', href: 'https://docs.google.com/presentation/d/1wurL2AlC31BDbOfnInG0sIhbZxPfTUlbWDjJCHFLe8o/edit?usp=sharing' },
          { label: 'Solutions', href: 'https://docs.google.com/document/d/1VW1I5rZLKXUGQEidYOTWeHktPAq92X2klO9uFHLjCZY/edit?usp=sharing' },
        ], '11/2 – 11/6'],
        ['SRC: Bias in Data', '-', '11/9 – 11/13'],
        ['SRC: Hands-on Workshop', '-', '11/16 – 11/20'],
        ['Conceptual: HW8 and HW9', '-', '11/30 – 12/4'],
      ],
    },
    accent: '#d2a8ff',
    action: 'Check the calendar',
  },
  {
    id: 'calendar',
    number: '05',
    label: 'Calendar',
    eyebrow: 'Plan your semester',
    title: 'Calendar',
    embedUrl: 'https://calendar.google.com/calendar/embed?src=c_641b9f9a16d4438d5555460da49a8e42d6a3e69fec7e24282c92a452a6fc1268%40group.calendar.google.com&ctz=America%2FNew_York',
    meta: ['M / W / F lectures', 'Released 2 PM ET', 'Due 11:59 PM ET'],
    accent: '#b8de6f',
    action: 'Meet the staff',
  },
  {
    id: 'staff',
    number: '06',
    label: 'Staff',
    title: 'Staff',
    members: [
      { id: 'professor', name: 'Amy Greenwald', role: 'Professor', image: chickenPhoto, hometown: 'Providence, RI', bio: "Hi! My name is Amy, and I've been a Brown prof for longer than most of the students in this class have been alive. Throughout my career, I've taught intro AI and intro CS (with the aim of teaching students to program functionally, not dysfunctionally), Internet Agent Economics, and Algorithmic Game Theory. My research area is AI, specifically multi-agent systems, which concerns autonomous agent and system design for effective agent interaction. On the rare occasions when I'm not busy at work, I enjoy sports: soccer, biking, tennis, ice hockey, and more!", shirt: '#ff6b57', detail: '#143a58', skin: '#d7a06f', hair: '#3e2a22' },
      { id: 'head-ta-1', name: 'Salman Aji', role: 'HTA', image: salmanAjiPhoto, hometown: 'Latakia, Syria', bio: "Hey! I'm Salman, and I'm a senior from Syria studying CS and APMA. In my free time, I love to play Minecraft, watch a sitcom (currently looking for one to watch next), or hike! Super excited to meet you all :)", shirt: '#f4c84a', detail: '#ca6a36', skin: '#9a6048', hair: '#241e20' },
      { id: 'head-ta-2', name: 'Mehdi Atmani', role: 'HTA', image: mehdiAtmaniPhoto, hometown: 'Casablanca, Morocco', bio: "Hi! I’m Mehdi, a senior double majoring in Computer Science and APMA–Econ. Outside of school, I enjoy playing poker, building in Minecraft, and going on side quests. Super excited to meet you all!", shirt: '#5cb9e8', detail: '#194a72', skin: '#efbd8e', hair: '#72503b' },
      { id: 'sta-uta', name: 'Myan Nguyen', role: 'Joint STA/UTA', image: myanNguyenPhoto, hometown: 'Westbrook, CT', bio: "Hey everyone! I'm a senior studying Computer Science. Outside of the CIT, you can usually find me in Ceremony, playing tennis or spikeball, or on a walk around College Hill!", shirt: '#a8df63', detail: '#426f3b', skin: '#bd7f5c', hair: '#342824' },
      { id: 'uta-1', name: 'Ashley Luo', role: 'UTA', image: ashleyLuoPhoto, hometown: 'Weston', bio: "I love watercolor and sewing! And I cannot wiggle my eyebrows at all.", shirt: '#d2a8ff', detail: '#624c98', skin: '#e1ad7d', hair: '#2a2029' },
      { id: 'uta-2', name: 'David Vassalluzzo', role: 'UTA', image: davidVassalluzzoPhoto, hometown: 'Boca Raton, FL', bio: "Hello everyone! I'm David Vassalluzzo, a junior from Boca Raton, Florida, studying APMA-CS. I love all things AI and playing and watching sports, so feel free to chat with me about that. I'm looking forward to meeting all of you.", shirt: '#ff9eb5', detail: '#9e4763', skin: '#8e563e', hair: '#16191b' },
      { id: 'uta-3', name: 'Joanne Ding', role: 'UTA', image: joanneDingPhoto, hometown: 'Shanghai, China', bio: "Hi! I'm a junior studying Math-CS. Outside of class, I enjoy exploring Providence, browsing the stacks at the Orwig Music Library, and playing the flute. Excited to meet everyone!", shirt: '#78d8c4', detail: '#25766e', skin: '#efc39c', hair: '#bc7a3e' },
      { id: 'uta-4', name: 'John Lockwood', role: 'UTA', image: johnLockwoodPhoto, hometown: 'Milford, PA', bio: "Hi! I'm a senior studying applied math and computer science. I like to swim, play piano, play video games, and listen to music.", shirt: '#ff9a58', detail: '#934423', skin: '#b97452', hair: '#37251f' },
      { id: 'uta-5', name: 'Sydney Rondeau', role: 'UTA', image: sydneyRondeauPhoto, hometown: 'Cherry Hill, NJ', bio: "Hi! I'm a junior studying Apma-Bio. I love going to the gym, playing soccer, reading, and Drake Maye. I'm so excited for this semester and can't wait to meet you all!", shirt: '#7ea7ff', detail: '#344f9c', skin: '#f1c6a0', hair: '#4d3428' },
      { id: 'uta-6', name: 'Tyrone Serapio', role: 'UTA', image: tyroneSerapioPhoto, hometown: 'San Juan, Philippines', bio: "Hi! I’m Tyrone. I like learning card tricks and cardistry. Really looking forward to meet you all! ", shirt: '#d7e65b', detail: '#647529', skin: '#774a38', hair: '#171719' },
    ],
    accent: '#ff9eb5',
    action: 'Open resources',
  },
  {
    id: 'resources',
    number: '07',
    label: 'Resources',
    eyebrow: 'Keep these close',
    title: 'Resources',
    resourceGroups: [
      {
        title: 'Course Policies',
        items: [
          { label: 'Course Missive', href: 'https://hackmd.io/@cs410/SJkhYLI_fg' },
        ],
      },
      {
        title: 'Python and HW Guides',
        items: [
          { label: 'Testing Guide', href: 'https://docs.google.com/document/d/1otaPyhze73Qv6GMfuddAoTQJg10a5Fj8ICOaEraqBtA/edit?tab=t.0#heading=h.60udf8bnil5l' },
          { label: 'Python Set Up', href: 'https://hackmd.io/@cs410/BJvhqHXuR' },
        ],
      },
      {
        title: 'General Resources',
        items: [
          { label: 'EdStem', href: 'https://edstem.org/us/courses/105523/discussion' },
          { label: 'Gradescope', detail: 'Code: YG7YZZ' },
        ],
      },
    ],
    accent: '#78d8c4',
    action: 'Back to course intro',
  },
]
