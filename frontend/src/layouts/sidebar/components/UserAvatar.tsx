import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/features/auth/types";
import { initiales } from "@/utils";

interface Props {
  user: User;
}

export default function UserAvatar({ user }: Props) {
  const username = user.first_name + " " + user.last_name;

  return (
    <>
      <Avatar>
        <AvatarImage alt={username} src={user.profile_picture ?? ""} />
        <AvatarFallback className="bg-muted-foreground text-background">
          {initiales(user)}
        </AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-start text-sm leading-tight">
        <span className="truncate font-medium">{username}</span>
        {user.email && <span className="truncate text-xs">{user.email}</span>}
      </div>
    </>
  );
}
