export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  banner: string;
  bio: string;
  verified: boolean;
  onchain: boolean;
  wallet: string;
  followers: number;
  following: number;
  joined: string;
  location?: string;
  link?: string;
}

export interface Comment {
  id: string;
  authorId: string;
  text: string;
  createdAt: string;
  likes: number;
}

export interface Post {
  id: string;
  authorId: string;
  text: string;
  image?: string;
  createdAt: string;
  likes: number;
  comments: Comment[];
  reposts: number;
  shares: number;
  onchain: boolean;
  liked?: boolean;
  reposted?: boolean;
  repostedBy?: string; // user id who reposted into feed
  tags?: string[];
}

export interface Trend {
  category: string;
  topic: string;
  posts: string;
}

export type NotificationType = 'like' | 'repost' | 'follow' | 'comment' | 'mention';

export interface AppNotification {
  id: string;
  type: NotificationType;
  actorId: string;
  createdAt: string;
  text: string;
  postText?: string;
  read: boolean;
}

export interface DirectMessage {
  id: string;
  fromId: string;
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  userId: string;
  messages: DirectMessage[];
  unread: number;
}
