import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [joined, setJoined] = useState(false);
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Reading room</CardTitle>
        <CardDescription>A quiet space for your next idea.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Keep notes, collect references, and share what matters.</p>
      </CardContent>
      <CardFooter>
        <Button onClick={() => setJoined(!joined)}>
          {joined ? "Leave workspace" : "Join workspace"}
        </Button>
        <span className="sr-only" role="status">
          {joined ? "You joined the workspace." : "You have not joined."}
        </span>
      </CardFooter>
    </Card>
  );
}
