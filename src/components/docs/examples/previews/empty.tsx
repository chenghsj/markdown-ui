import { FolderOpen } from "lucide-react";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Preview() {
  const [created, setCreated] = useState(false);
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpen />
        </EmptyMedia>
        <EmptyTitle>
          {created ? "Your first project is ready" : "No projects yet"}
        </EmptyTitle>
        <EmptyDescription>
          {created
            ? "Start by adding your first note."
            : "Create a project to organize your notes and references."}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => setCreated(!created)}>
          {created ? "Reset demo" : "Create project"}
        </Button>
      </EmptyContent>
    </Empty>
  );
}
