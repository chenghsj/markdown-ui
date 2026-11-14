import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Preview() {
  return (
    <div className="flex gap-4">
      <Avatar>
        <AvatarFallback>JL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MK</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AS</AvatarFallback>
      </Avatar>
    </div>
  );
}
