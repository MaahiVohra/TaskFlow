import type { User } from "../types/types";

type AvatarSize = "sm" | "md";

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: "w-6 h-6 text-label-sm",
  md: "w-8 h-8 text-label-md",
};

type UserAvatarProps = {
  user: User;
  size?: AvatarSize;
};

function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function UserAvatar({ user, size = "md" }: UserAvatarProps) {
  if (user.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.name}
        className={`${SIZE_CLASSES[size]} rounded-full object-cover`}
      />
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-medium`}
    >
      {getInitials(user.name)}
    </div>
  );
}
