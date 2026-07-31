import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Post } from '../types';
import { posts as seedPosts } from '../data/posts';
import { CURRENT_USER_ID } from '../data/users';

interface Wallet {
  connected: boolean;
  address: string;
  ens: string;
}

interface AppState {
  posts: Post[];
  theme: 'dark' | 'light';
  wallet: Wallet;
  following: Set<string>;
  toggleTheme: () => void;
  connectWallet: () => void;
  disconnectWallet: () => void;
  toggleLike: (postId: string) => void;
  toggleRepost: (postId: string) => void;
  toggleFollow: (userId: string) => void;
  isFollowing: (userId: string) => boolean;
  addPost: (text: string, image?: string, onchain?: boolean) => void;
  addComment: (postId: string, text: string) => void;
  getPost: (postId: string) => Post | undefined;
  postsByAuthor: (userId: string) => Post[];
}

const AppContext = createContext<AppState | null>(null);

const MOCK_WALLET: Wallet = {
  connected: false,
  address: '0x9F4a3E1b7C2d8A9f0E5c6B4a2D1e7b21',
  ens: 'naveen.uo.eth',
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(() =>
    seedPosts.map((p) => ({ ...p, comments: [...p.comments] })),
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = typeof localStorage !== 'undefined' && localStorage.getItem('uo-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [wallet, setWallet] = useState<Wallet>(MOCK_WALLET);
  const [following, setFollowing] = useState<Set<string>>(
    () => new Set(['u_ada', 'u_leo', 'u_mira', 'u_nova']),
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('uo-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    [],
  );

  const connectWallet = useCallback(
    () => setWallet((w) => ({ ...w, connected: true })),
    [],
  );
  const disconnectWallet = useCallback(
    () => setWallet((w) => ({ ...w, connected: false })),
    [],
  );

  const toggleLike = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) }
          : p,
      ),
    );
  }, []);

  const toggleRepost = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, reposted: !p.reposted, reposts: p.reposts + (p.reposted ? -1 : 1) }
          : p,
      ),
    );
  }, []);

  const toggleFollow = useCallback((userId: string) => {
    setFollowing((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) next.delete(userId);
      else next.add(userId);
      return next;
    });
  }, []);

  const isFollowing = useCallback((userId: string) => following.has(userId), [following]);

  const addPost = useCallback(
    (text: string, image?: string, onchain = false) => {
      const post: Post = {
        id: `p_${Date.now()}`,
        authorId: CURRENT_USER_ID,
        text,
        image: image || undefined,
        createdAt: new Date().toISOString(),
        likes: 0,
        reposts: 0,
        shares: 0,
        onchain,
        comments: [],
      };
      setPosts((prev) => [post, ...prev]);
    },
    [],
  );

  const addComment = useCallback((postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c_${Date.now()}`,
                  authorId: CURRENT_USER_ID,
                  text,
                  createdAt: new Date().toISOString(),
                  likes: 0,
                },
              ],
            }
          : p,
      ),
    );
  }, []);

  const getPost = useCallback((postId: string) => posts.find((p) => p.id === postId), [posts]);
  const postsByAuthor = useCallback(
    (userId: string) => posts.filter((p) => p.authorId === userId),
    [posts],
  );

  const value = useMemo<AppState>(
    () => ({
      posts,
      theme,
      wallet,
      following,
      toggleTheme,
      connectWallet,
      disconnectWallet,
      toggleLike,
      toggleRepost,
      toggleFollow,
      isFollowing,
      addPost,
      addComment,
      getPost,
      postsByAuthor,
    }),
    [
      posts,
      theme,
      wallet,
      following,
      toggleTheme,
      connectWallet,
      disconnectWallet,
      toggleLike,
      toggleRepost,
      toggleFollow,
      isFollowing,
      addPost,
      addComment,
      getPost,
      postsByAuthor,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
