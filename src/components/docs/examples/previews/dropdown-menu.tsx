import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";

export default function DropdownMenuPreview() {
  const [notifications, setNotifications] = useState(true);
  const [action, setAction] = useState("No action selected");
  return (
    <div className="grid gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="justify-self-center">
            Open account menu
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuLabel inset>My account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            inset
            onSelect={() => setAction("Profile selected")}
          >
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            inset
            onSelect={() => setAction("Billing selected")}
          >
            Billing
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem
            checked={notifications}
            onCheckedChange={(checked) => setNotifications(checked === true)}
          >
            Notifications
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status">
        {action}. Notifications {notifications ? "on" : "off"}.
      </p>
    </div>
  );
}
