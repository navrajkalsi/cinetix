import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/features/auth/types";
import { initiales } from "@/utils";
import { UserIcon } from "lucide-react";

interface Props {
  user: User | null;
}

export default function UserAvatar({ user }: Props) {
  const username = user?.first_name + " " + user?.last_name;

  return (
    <>
      <Avatar>
        <AvatarImage alt={username} src={user?.profile_picture ?? undefined} />
        <AvatarFallback className="bg-muted-foreground text-background">
          {user ? initiales(user) : <UserIcon />}
        </AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-start text-sm leading-tight">
        <span className="truncate font-medium">
          {user ? username : "Create your account"}
        </span>
        <span className="truncate text-xs text-muted-foreground">
          {user ? user.email : "& share your journey"}
        </span>
      </div>
    </>
  );
}
