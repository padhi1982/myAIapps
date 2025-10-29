export enum Vibe {
  Calm = 'Calm',
  Hustle = 'Hustle',
  GlowUp = 'Glow-Up',
  Chill = 'Chill',
}

export type VibeTheme = {
  name: Vibe;
  bg: string;
  primary: string;
  secondary: string;
  text: string;
  textMuted: string;
  textColorMuted: string;
  accent: string;
  chart: {
    stroke: string;
    fill: string;
  };
};

export type View = 'dashboard' | 'playlists' | 'oracle' | 'deals' | 'social';

export interface Transaction {
  id: string;
  icon: string;
  merchant: string;
  category: string;
  date: string;
  amount: number;
}

export interface User {
  name: string;
  avatarUrl?: string;
  accounts: {
    checking: number;
    savings: number;
  };
  transactions: Transaction[];
  xp: number;
  level: number;
}

export interface Playlist {
  id: number;
  title: string;
  goal: number;
  progress: number;
  emoji: string;
  description: string;
  category: string;
}

export interface GrowthPlan {
  id: number;
  title: string;
  balance: number;
  emoji: string;
  description: string;
}

export interface Deal {
  id: number;
  merchant: string;
  offer: string;
  distance: string;
  logoUrl: string;
}

export interface ChatAction {
  type: string; // e.g., 'CREATE_CD', 'CREATE_HYSA'
  label: string; // e.g., 'Create a CD'
}

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
    actions?: ChatAction[];
}

export interface Bill {
  id: string;
  merchant: string;
  amount: number;
  dueDate: string;
  icon: string;
}

export interface Contact {
  id: string;
  name: string;
  avatarUrl: string;
  handle: string;
  isZelleMember: boolean;
}

export interface Post {
  id: string;
  authorId: string;
  text: string;
  timestamp: string;
  likes: number;
  comments: number;
}

export interface CardDeal {
  id: string;
  name: string;
  issuer: string;
  reward: string;
  category: string;
  icon: string;
}

export interface AdventureExpense {
  id: string;
  description: string;
  amount: number;
}

export interface Adventure {
  id: string;
  title: string;
  emoji: string;
  budget: number;
  participants: string[]; // array of contact IDs
  expenses: AdventureExpense[];
}