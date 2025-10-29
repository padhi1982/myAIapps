import { Vibe, VibeTheme, Playlist, Deal, ChatMessage, Transaction, GrowthPlan, User, Bill, Contact, Post, CardDeal, Adventure } from './types';

export const VIBE_THEMES: Record<Vibe, VibeTheme> = {
  [Vibe.Calm]: {
    name: Vibe.Calm,
    bg: 'bg-slate-900',
    primary: 'bg-blue-900/50',
    secondary: 'bg-blue-800/30',
    text: 'text-blue-100',
    textMuted: 'text-blue-300/70',
    textColorMuted: '#93c5fd',
    accent: 'text-cyan-400',
    chart: {
      stroke: '#38bdf8', // sky-400
      fill: 'url(#calmGradient)',
    },
  },
  [Vibe.Hustle]: {
    name: Vibe.Hustle,
    bg: 'bg-gray-900',
    primary: 'bg-red-900/50',
    secondary: 'bg-red-800/30',
    text: 'text-red-100',
    textMuted: 'text-red-300/70',
    textColorMuted: '#fca5a5',
    accent: 'text-amber-400',
    chart: {
      stroke: '#f59e0b', // amber-500
      fill: 'url(#hustleGradient)',
    },
  },
  [Vibe.GlowUp]: {
    name: Vibe.GlowUp,
    bg: 'bg-zinc-900',
    primary: 'bg-purple-900/50',
    secondary: 'bg-purple-800/30',
    text: 'text-purple-100',
    textMuted: 'text-purple-300/70',
    textColorMuted: '#d8b4fe',
    accent: 'text-pink-400',
    chart: {
      stroke: '#f472b6', // pink-400
      fill: 'url(#glowUpGradient)',
    },
  },
  [Vibe.Chill]: {
    name: Vibe.Chill,
    bg: 'bg-gray-900',
    primary: 'bg-emerald-900/50',
    secondary: 'bg-emerald-800/30',
    text: 'text-emerald-100',
    textMuted: 'text-emerald-300/70',
    textColorMuted: '#6ee7b7',
    accent: 'text-teal-300',
    chart: {
      stroke: '#5eead4', // teal-300
      fill: 'url(#chillGradient)',
    },
  },
};

export const MOCK_TRANSACTIONS: Transaction[] = [
    { id: '1', icon: '☕️', merchant: 'Vibe Coffee', category: 'Food & Drink', date: 'Today', amount: -5.50 },
    { id: '2', icon: '🎵', merchant: 'Spotify', category: 'Subscription', date: 'Yesterday', amount: -10.99 },
    { id: '3', icon: '🍔', merchant: 'Local Burger Joint', category: 'Food & Drink', date: '2 days ago', amount: -15.75 },
    { id: '4', icon: '💸', merchant: 'Paycheck', category: 'Income', date: '3 days ago', amount: 1200.00 },
];

export const MOCK_USER: User = {
  name: 'Alex',
  avatarUrl: 'https://picsum.photos/100',
  accounts: {
    checking: 1250.75,
    savings: 5820.10,
  },
  transactions: MOCK_TRANSACTIONS,
  level: 5,
  xp: 350,
};

export const MOCK_PLAYLISTS: Playlist[] = [
  { id: 1, title: 'Summer Festival Fund', goal: 800, progress: 320, emoji: '🎉', description: 'Saving up for tickets and merch.', category: 'entertainment' },
  { id: 2, title: 'New Gaming PC', goal: 2500, progress: 1950, emoji: '💻', description: 'For that sweet 4K 120fps experience.', category: 'gaming' },
  { id: 3, title: 'Weekend Getaway', goal: 500, progress: 450, emoji: '✈️', description: 'A quick trip to the coast.', category: 'travel' },
  { id: 4, title: 'Next-Gen Sneaker Drop', goal: 350, progress: 110, emoji: '👟', description: 'Gotta cop the latest release.', category: 'shopping' },
];

export const MOCK_GROWTH_PLANS: GrowthPlan[] = [
    { id: 1, title: 'Retirement Vibe (401k)', balance: 12500, emoji: '📈', description: 'Investing for the long-term glow up.' },
    { id: 2, title: 'Future Fund', balance: 4200, emoji: '🌱', description: 'General investments for what\'s next.' },
];

export const MOCK_DEALS: Deal[] = [
  { id: 1, merchant: 'Vibe Coffee', offer: '15% off any drink', distance: '0.2 mi', logoUrl: 'https://picsum.photos/seed/coffee/100' },
  { id: 2, merchant: 'Local Burger Joint', offer: 'Free fries with any burger', distance: '0.5 mi', logoUrl: 'https://picsum.photos/seed/burger/100' },
  { id: 3, merchant: 'Indie Record Store', offer: '10% off all vinyl', distance: '0.8 mi', logoUrl: 'https://picsum.photos/seed/vinyl/100' },
  { id: 4, merchant: 'Streetwear Boutique', offer: '$20 off purchases over $100', distance: '1.2 mi', logoUrl: 'https://picsum.photos/seed/fashion/100' },
];

export const MOCK_CARD_DEALS: CardDeal[] = [
  { id: 'cd1', name: 'Vibe Voyager Card', issuer: 'Bread Bank', reward: '3x points on travel', category: 'travel', icon: '✈️' },
  { id: 'cd2', name: 'Pixel Points Card', issuer: 'Bread Bank', reward: '5% cashback on games', category: 'gaming', icon: '🎮' },
  { id: 'cd3', name: 'GlowUp Rewards', issuer: 'Bread Bank', reward: '2% cashback on everything', category: 'shopping', icon: '🛍️' },
];

export const MOCK_CHART_DATA = [
    { name: 'Jan', spending: 400, savings: 240 },
    { name: 'Feb', spending: 300, savings: 139 },
    { name: 'Mar', spending: 200, savings: 980 },
    { name: 'Apr', spending: 278, savings: 390 },
    { name: 'May', spending: 189, savings: 480 },
    { name: 'Jun', spending: 239, savings: 380 },
    { name: 'Jul', spending: 349, savings: 430 },
];

export const MOCK_FINANCIAL_PLANNER_DATA = [
    { category: 'Grow 🌱', value: 350 },
    { category: 'Heavenly ✨', value: 280 },
    { category: 'Life Needs 🏠', value: 550 },
    { category: 'Subscriptions 🔁', value: 70 },
    { category: 'Thrashed 🗑️', value: 150 },
];


export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
    { sender: 'ai', text: 'Greetings, Alex! The stars have aligned. I see you\'re working on some goals like "Weekend Getaway". What financial wisdom do you seek today? 🔮' }
];

export const USER_ID = 'alex_id';

export const MOCK_BILLS: Bill[] = [
  { id: 'b1', merchant: 'Spotify', amount: 10.99, dueDate: 'in 3 days', icon: '🎵' },
  { id: 'b2', merchant: 'Netflix', amount: 15.49, dueDate: 'in 5 days', icon: '🎬' },
  { id: 'b3', merchant: 'Gym Membership', amount: 40.00, dueDate: 'in 8 days', icon: '🏋️' },
];

export const MOCK_CONTACTS: Contact[] = [
  { id: 'c1', name: 'Casey', avatarUrl: 'https://picsum.photos/seed/casey/100', handle: '@casey', isZelleMember: true },
  { id: 'c2', name: 'Jordan', avatarUrl: 'https://picsum.photos/seed/jordan/100', handle: '@jordan', isZelleMember: true },
  { id: 'c3', name: 'Taylor', avatarUrl: 'https://picsum.photos/seed/taylor/100', handle: '@tay', isZelleMember: true },
  { id: 'c4', name: 'Riley', avatarUrl: 'https://picsum.photos/seed/riley/100', handle: '@rileyp', isZelleMember: false },
];

export const MOCK_POSTS: Post[] = [
    { id: 'p1', authorId: 'c1', text: 'Just hit my savings goal for the festival! 🎉 So hyped!', timestamp: '2h ago', likes: 15, comments: 2 },
    { id: 'p2', authorId: USER_ID, text: 'Thinking about starting a new playlist for a drone... any recommendations? 🤔', timestamp: '5h ago', likes: 8, comments: 4 },
    { id: 'p3', authorId: 'c3', text: 'That VibeOracle is surprisingly on point. Told me to chill on the takeout and it wasn\'t wrong lol', timestamp: '1d ago', likes: 22, comments: 6 },
];

export const MOCK_ADVENTURES: Adventure[] = [
  {
    id: 'adv1',
    title: 'Beach Bonfire',
    emoji: '🔥',
    budget: 200,
    participants: ['c1', 'c2', 'c3'],
    expenses: [
      { id: 'e1', description: 'Firewood', amount: 30 },
      { id: 'e2', description: 'Snacks & Drinks', amount: 75 },
    ],
  },
  {
    id: 'adv2',
    title: 'Mountain Hike',
    emoji: '⛰️',
    budget: 100,
    participants: ['c1', 'c3'],
    expenses: [
      { id: 'e3', description: 'Gas', amount: 25 },
      { id: 'e4', description: 'Park Entry', amount: 15 },
      { id: 'e5', description: 'Trail Mix', amount: 12 },
    ],
  },
];
