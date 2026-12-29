import { useLoaderData } from "react-router";
import type { User } from "../auth/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initiales } from "@/utils";
import { Item, ItemContent, ItemTitle } from "@/components/ui/item";

export default function Account() {
  const user: User = useLoaderData();
  const username = user.first_name + " " + user.last_name;

  return (
    <Card className="mx-auto w-full max-w-sm max-h-3/4 overflow-y-auto shadow-black z-10">
      <CardHeader>
        <Avatar className="size-14 mx-auto">
          <AvatarImage src={user.profile_picture ?? undefined} />
          <AvatarFallback className="bg-muted-foreground text-background text-xl">
            {initiales(user)}
          </AvatarFallback>
        </Avatar>
      </CardHeader>

      <CardContent>
        <Item>
          <ItemTitle>Name</ItemTitle>
          <ItemContent>{username}</ItemContent>
        </Item>
        <Item>
          <ItemTitle>Email</ItemTitle>
          <ItemContent>{user.email}</ItemContent>
        </Item>
      </CardContent>

      <CardFooter></CardFooter>
    </Card>
  );
}
