export interface PlayerStats {
  // Pitcher stats
  era?: string;
  whip?: string;
  k9?: string;
  bb9?: string;
  // Batter stats
  avg?: string;
  hr?: string;
  rbi?: string;
  ops?: string;
}

export interface PlayerPhysical {
  height: string;
  weight: string;
  dash50: string;
  farThrow: string;
  gripRight: string;
  gripLeft: string;
}

export interface CareerHistory {
  team: string;
  period: string;
}

export interface PlayerAgent {
  name: string;
  agency: string;
  email: string;
  phone: string;
}

export interface ContractOffer {
  date: string;
  amount: string;
  type: string;
  status: 'Pending' | 'Rejected' | 'Accepted';
}

export interface PlayerDocument {
  type: 'passport' | 'visa' | 'medical' | 'photo';
  status: 'valid' | 'expired' | 'missing';
  date?: string;
}

export interface ScheduleEvent {
  title: string;
  date: string;
  status: 'upcoming' | 'completed';
}

export interface Player {
  id: string;
  name: string;
  position: string;
  age: number;
  team: string;
  country: string;
  status: string; // "Active", "Negotiating", etc.
  stage?: string; // "scout", "negotiation", "visa", "flight", "arrival" (for pipeline)
  rating?: string; // "S", "A", "B", "C", etc.
  img?: string; // URL to player image
  
  // Detailed Data
  stats: PlayerStats;
  physical: PlayerPhysical;
  history: CareerHistory[];
  injuries: string; // Description or "None"
  awards: string[];
  
  // Contract Data
  agent: PlayerAgent;
  contractOffers: ContractOffer[];
  teamAgreed: boolean;
  playerAgreed: boolean;
  
  // Documents
  documents: PlayerDocument[];
  
  // Schedule
  schedule: ScheduleEvent[];
  
  // Video placeholder
  videoTitle: string;
}
