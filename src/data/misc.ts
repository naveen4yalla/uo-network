import type { AppNotification, Conversation, Trend } from '../types';

const now = Date.now();
const min = (m: number) => new Date(now - m * 60_000).toISOString();
const hr = (h: number) => new Date(now - h * 3_600_000).toISOString();
const day = (d: number) => new Date(now - d * 86_400_000).toISOString();

export const trends: Trend[] = [
  { category: 'Web3 · Trending', topic: '#ZeroKnowledge', posts: '48.2K posts' },
  { category: 'Design', topic: 'The One Number', posts: '31.9K posts' },
  { category: 'Trending in Tech', topic: 'Decentralized Social', posts: '22.4K posts' },
  { category: 'Engineering', topic: 'Rust + WASM', posts: '15.1K posts' },
  { category: 'Public Goods', topic: '#GrantsRound', posts: '9.8K posts' },
  { category: 'Trending', topic: 'On-Chain Identity', posts: '7.6K posts' },
];

export const searchTopics = [
  'zk',
  'design',
  'web3',
  'rust',
  'dataviz',
  'onchain',
  'community',
  'research',
  'infra',
  'photography',
];

export const notifications: AppNotification[] = [
  { id: 'n1', type: 'like', actorId: 'u_ada', createdAt: min(4), text: 'liked your post', postText: 'gm — pushed the new compose flow to the network. optimistic UI end to end.', read: false },
  { id: 'n2', type: 'follow', actorId: 'u_mira', createdAt: min(22), text: 'followed you', read: false },
  { id: 'n3', type: 'repost', actorId: 'u_leo', createdAt: hr(1), text: 'reposted your post', postText: 'design systems are just empathy with a spec sheet.', read: false },
  { id: 'n4', type: 'comment', actorId: 'u_sam', createdAt: hr(2), text: 'replied to your post', postText: 'the on-chain verified badge is a nice touch, how are you attesting?', read: true },
  { id: 'n5', type: 'mention', actorId: 'u_priya', createdAt: hr(4), text: 'mentioned you', postText: 'shoutout to @naveen for the cleanest feed layout on the network right now.', read: true },
  { id: 'n6', type: 'like', actorId: 'u_nova', createdAt: hr(6), text: 'liked your post', postText: 'ownership should be the default, not the upgrade.', read: true },
  { id: 'n7', type: 'follow', actorId: 'u_yuki', createdAt: hr(9), text: 'followed you', read: true },
  { id: 'n8', type: 'repost', actorId: 'u_dara', createdAt: day(1), text: 'reposted your post', postText: 'the first five minutes decide the next five months.', read: true },
  { id: 'n9', type: 'like', actorId: 'u_tom', createdAt: day(1), text: 'liked your post', postText: 'runbooks are love letters to your future self.', read: true },
  { id: 'n10', type: 'comment', actorId: 'u_leo', createdAt: day(2), text: 'replied to your post', postText: 'that spacing rhythm is doing so much quiet work.', read: true },
];

export const conversations: Conversation[] = [
  {
    id: 'conv_ada',
    userId: 'u_ada',
    unread: 2,
    messages: [
      { id: 'm1', fromId: 'u_ada', text: 'hey! saw your compose flow demo — the optimistic like is buttery', createdAt: hr(3) },
      { id: 'm2', fromId: 'u_me', text: 'thank you! took a few tries to get the rollback-on-error feeling right', createdAt: hr(3) },
      { id: 'm3', fromId: 'u_ada', text: 'we should compare notes on the attestation format. free thursday?', createdAt: min(30) },
      { id: 'm4', fromId: 'u_ada', text: 'also — are you coming to the zk meetup next week?', createdAt: min(12) },
    ],
  },
  {
    id: 'conv_leo',
    userId: 'u_leo',
    unread: 0,
    messages: [
      { id: 'm5', fromId: 'u_leo', text: 'the 8px grid on your feed is *chef’s kiss*', createdAt: hr(20) },
      { id: 'm6', fromId: 'u_me', text: 'coming from you that means a lot 🙏', createdAt: hr(20) },
      { id: 'm7', fromId: 'u_leo', text: 'sending you a figma of a right-rail variant, curious what you think', createdAt: hr(19) },
    ],
  },
  {
    id: 'conv_mira',
    userId: 'u_mira',
    unread: 1,
    messages: [
      { id: 'm8', fromId: 'u_mira', text: 'loved your take on ownership as a default. want to write it up together?', createdAt: day(1) },
      { id: 'm9', fromId: 'u_me', text: 'yes! i have a rough draft, will share tonight', createdAt: day(1) },
      { id: 'm10', fromId: 'u_mira', text: 'perfect. no rush — receipts over promises 😄', createdAt: hr(5) },
    ],
  },
  {
    id: 'conv_sam',
    userId: 'u_sam',
    unread: 0,
    messages: [
      { id: 'm11', fromId: 'u_me', text: 'that rust rewrite thread was gold', createdAt: day(2) },
      { id: 'm12', fromId: 'u_sam', text: 'haha thanks. flat graphs forever', createdAt: day(2) },
    ],
  },
  {
    id: 'conv_nova',
    userId: 'u_nova',
    unread: 0,
    messages: [
      { id: 'm13', fromId: 'u_nova', text: 'your feed would be a great reference implementation for the grant demo', createdAt: day(3) },
      { id: 'm14', fromId: 'u_me', text: 'happy to help — send me the brief', createdAt: day(3) },
    ],
  },
];
