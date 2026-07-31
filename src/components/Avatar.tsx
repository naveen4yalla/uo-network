import { Link } from 'react-router-dom';
import type { User } from '../types';

const sizeMap = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
  xl: 'h-24 w-24 md:h-32 md:w-32',
};

export function Avatar({
  user,
  size = 'md',
  link = true,
  ring = false,
}: {
  user: User;
  size?: keyof typeof sizeMap;
  link?: boolean;
  ring?: boolean;
}) {
  const img = (
    <img
      src={user.avatar}
      alt={user.name}
      loading="lazy"
      className={`${sizeMap[size]} rounded-full bg-slate-200 object-cover dark:bg-white/10 ${
        ring ? 'ring-4 ring-white dark:ring-[#0b0b12]' : ''
      }`}
    />
  );
  if (!link) return img;
  return (
    <Link to={`/profile/${user.handle}`} className="shrink-0 transition-opacity hover:opacity-90">
      {img}
    </Link>
  );
}
