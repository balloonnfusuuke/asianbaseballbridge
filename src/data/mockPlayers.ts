import { Player } from '@/types/player';

export const MOCK_PLAYERS: Player[] = [
  {
    id: "1",
    name: "Sombat Meekk",
    position: "Pitcher",
    age: 24,
    team: "Bangkok Monarchs",
    country: "Thailand",
    status: "Negotiating",
    stage: "negotiation",
    rating: "A",
    img: "https://picsum.photos/seed/pitcher1/100/100",
    stats: {
      era: "2.45",
      whip: "1.10",
      k9: "9.5",
      bb9: "2.1"
    },
    physical: {
      height: "185cm",
      weight: "88kg",
      dash50: "6.2s",
      farThrow: "110m",
      gripRight: "65kg",
      gripLeft: "62kg"
    },
    history: [
      { team: "Bangkok Monarchs", period: "2021 - 2023" },
      { team: "Thailand National Team (U18)", period: "2020" }
    ],
    injuries: "None reported in last 3 years.",
    awards: ["Thai League MVP 2023", "Best Pitcher 2022"],
    agent: {
      name: "Michael Chang",
      agency: "Global Sports Management",
      email: "m.chang@example.com",
      phone: "+66 81 234 5678"
    },
    contractOffers: [
      { date: '2023-11-01', amount: '¥3,500,000', type: 'Initial Offer', status: 'Rejected' },
      { date: '2023-11-05', amount: '¥4,200,000', type: 'Revised Offer', status: 'Pending' }
    ],
    teamAgreed: true,
    playerAgreed: false,
    documents: [
      { type: 'passport', status: 'valid', date: 'Exp: 2028-05-20' },
      { type: 'visa', status: 'missing', date: 'Due: 2023-12-01' },
      { type: 'medical', status: 'expired', date: 'Exp: 2023-10-15' },
      { type: 'photo', status: 'valid', date: 'Uploaded: 2023-11-01' }
    ],
    schedule: [
      { title: "Visa Deadline", date: '2023-12-01', status: 'upcoming' },
      { title: "Flight", date: '2024-01-15', status: 'upcoming' },
      { title: "Arrival", date: '2024-01-16', status: 'upcoming' },
      { title: "Medical Check", date: '2024-01-17', status: 'upcoming' },
      { title: "Press Conference", date: '2024-01-20', status: 'upcoming' }
    ],
    videoTitle: "Pitching Mechanics Analysis - 2023 Season"
  },
  {
    id: "2",
    name: "Chen Wei-Yin",
    position: "Shortstop",
    age: 22,
    team: "Taipei Lions",
    country: "Taiwan",
    status: "Scouting",
    stage: "scout",
    rating: "B+",
    img: "https://picsum.photos/seed/shortstop/100/100",
    stats: {
      avg: ".312",
      hr: "15",
      rbi: "68",
      ops: ".895"
    },
    physical: {
      height: "178cm",
      weight: "75kg",
      dash50: "5.9s",
      farThrow: "105m",
      gripRight: "55kg",
      gripLeft: "52kg"
    },
    history: [
      { team: "Taipei Lions", period: "2022 - 2023" },
      { team: "Taiwan University", period: "2020 - 2021" }
    ],
    injuries: "Minor ankle sprain (2022), fully recovered.",
    awards: ["Golden Glove 2023", "Rookie of the Year 2022"],
    agent: {
      name: "David Lin",
      agency: "Pacific Rim Sports",
      email: "d.lin@example.com",
      phone: "+886 912 345 678"
    },
    contractOffers: [],
    teamAgreed: false,
    playerAgreed: false,
    documents: [
      { type: 'passport', status: 'valid', date: 'Exp: 2029-01-10' },
      { type: 'visa', status: 'missing', date: 'Due: 2024-01-10' },
      { type: 'medical', status: 'missing', date: 'Due: 2024-01-15' },
      { type: 'photo', status: 'missing', date: 'Due: 2024-01-05' }
    ],
    schedule: [
      { title: "Scouting Report Due", date: '2023-11-20', status: 'upcoming' }
    ],
    videoTitle: "Batting Practice & Defensive Highlights"
  },
  {
    id: "3",
    name: "Lee Min-Ho",
    position: "Catcher",
    age: 26,
    team: "Seoul Warriors",
    country: "South Korea",
    status: "Visa Process",
    stage: "visa",
    rating: "S",
    img: "https://picsum.photos/seed/catcher/100/100",
    stats: {
      avg: ".285",
      hr: "22",
      rbi: "75",
      ops: ".850"
    },
    physical: {
      height: "182cm",
      weight: "90kg",
      dash50: "6.5s",
      farThrow: "115m",
      gripRight: "70kg",
      gripLeft: "68kg"
    },
    history: [
      { team: "Seoul Warriors", period: "2019 - 2023" },
      { team: "Busan High School", period: "2016 - 2018" }
    ],
    injuries: "Knee surgery (2020), fully recovered.",
    awards: ["Best Nine 2022", "Home Run Derby Champ 2021"],
    agent: {
      name: "Park Ji-Sung",
      agency: "K-Star Agency",
      email: "park.js@example.com",
      phone: "+82 10 1234 5678"
    },
    contractOffers: [
      { date: '2023-10-15', amount: '¥15,000,000', type: 'Final Offer', status: 'Accepted' }
    ],
    teamAgreed: true,
    playerAgreed: true,
    documents: [
      { type: 'passport', status: 'valid', date: 'Exp: 2027-08-15' },
      { type: 'visa', status: 'valid', date: 'Issued: 2023-11-10' },
      { type: 'medical', status: 'valid', date: 'Passed: 2023-11-01' },
      { type: 'photo', status: 'valid', date: 'Uploaded: 2023-10-20' }
    ],
    schedule: [
      { title: "Visa Application", date: '2023-11-01', status: 'completed' },
      { title: "Flight Booking", date: '2024-01-10', status: 'upcoming' },
      { title: "Arrival", date: '2024-01-25', status: 'upcoming' }
    ],
    videoTitle: "Catching Skills & Pop Time Analysis"
  },
  {
    id: "4",
    name: "Juan Rodriguez",
    position: "Outfielder",
    age: 21,
    team: "Havana Stars",
    country: "Cuba",
    status: "Flight Booked",
    stage: "flight",
    rating: "S+",
    img: "https://picsum.photos/seed/outfielder/100/100",
    stats: {
      avg: ".330",
      hr: "28",
      rbi: "92",
      ops: "1.050"
    },
    physical: {
      height: "190cm",
      weight: "95kg",
      dash50: "6.0s",
      farThrow: "120m",
      gripRight: "75kg",
      gripLeft: "72kg"
    },
    history: [
      { team: "Havana Stars", period: "2021 - 2023" }
    ],
    injuries: "None.",
    awards: ["MVP 2023", "Triple Crown 2023"],
    agent: {
      name: "Carlos Mendez",
      agency: "Latin Power Baseball",
      email: "c.mendez@example.com",
      phone: "+53 5 123 4567"
    },
    contractOffers: [
      { date: '2023-09-20', amount: '¥50,000,000', type: 'Final Offer', status: 'Accepted' }
    ],
    teamAgreed: true,
    playerAgreed: true,
    documents: [
      { type: 'passport', status: 'valid', date: 'Exp: 2030-03-12' },
      { type: 'visa', status: 'valid', date: 'Issued: 2023-11-15' },
      { type: 'medical', status: 'valid', date: 'Passed: 2023-11-10' },
      { type: 'photo', status: 'valid', date: 'Uploaded: 2023-09-25' }
    ],
    schedule: [
      { title: "Visa Issued", date: '2023-11-15', status: 'completed' },
      { title: "Flight to Tokyo", date: '2024-01-20', status: 'upcoming' },
      { title: "Press Conference", date: '2024-01-22', status: 'upcoming' }
    ],
    videoTitle: "Power Hitting Showcase"
  },
  {
    id: "5",
    name: "Kenji Sato",
    position: "Pitcher",
    age: 28,
    team: "Tokyo Giants (Farm)",
    country: "Japan",
    status: "Arrival",
    stage: "arrival",
    rating: "A-",
    img: "https://picsum.photos/seed/pitcher2/100/100",
    stats: {
      era: "1.85",
      whip: "0.95",
      k9: "10.2",
      bb9: "1.5"
    },
    physical: {
      height: "180cm",
      weight: "82kg",
      dash50: "6.5s",
      farThrow: "100m",
      gripRight: "60kg",
      gripLeft: "58kg"
    },
    history: [
      { team: "Tokyo Giants", period: "2018 - 2023" },
      { team: "Waseda University", period: "2014 - 2017" }
    ],
    injuries: "Elbow inflammation (2021).",
    awards: ["Farm League Strikeout King 2022"],
    agent: {
      name: "Taro Yamada",
      agency: "Japan Baseball Agency",
      email: "t.yamada@example.com",
      phone: "090-1234-5678"
    },
    contractOffers: [
      { date: '2023-12-01', amount: '¥20,000,000', type: 'Renewal', status: 'Accepted' }
    ],
    teamAgreed: true,
    playerAgreed: true,
    documents: [
      { type: 'passport', status: 'valid', date: 'N/A' },
      { type: 'visa', status: 'valid', date: 'N/A' },
      { type: 'medical', status: 'valid', date: 'Passed: 2023-12-05' },
      { type: 'photo', status: 'valid', date: 'Uploaded: 2023-12-01' }
    ],
    schedule: [
      { title: "Contract Signing", date: '2023-12-10', status: 'completed' },
      { title: "Spring Camp Join", date: '2024-02-01', status: 'upcoming' }
    ],
    videoTitle: "Bullpen Session - Slider Focus"
  }
];
