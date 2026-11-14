import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";

export default function DrawerPreview() {
  const [goal, setGoal] = useState(30);
  const [savedGoal, setSavedGoal] = useState(30);
  return (
    <div className="grid gap-3">
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="outline">Set daily goal</Button>
        </DrawerTrigger>
        <DrawerContent>
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader>
              <DrawerTitle>Daily reading goal</DrawerTitle>
              <DrawerDescription>
                Choose how many minutes you want to read each day.
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                aria-label="Decrease reading goal"
                disabled={goal <= 10}
                onClick={() => setGoal(goal - 10)}
              >
                <Minus aria-hidden="true" />
              </Button>
              <output aria-live="polite">{goal} minutes</output>
              <Button
                variant="outline"
                aria-label="Increase reading goal"
                disabled={goal >= 120}
                onClick={() => setGoal(goal + 10)}
              >
                <Plus aria-hidden="true" />
              </Button>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button onClick={() => setSavedGoal(goal)}>Save goal</Button>
              </DrawerClose>
              <DrawerClose asChild>
                <Button variant="outline" onClick={() => setGoal(savedGoal)}>
                  Cancel
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
      <p role="status">Saved goal: {savedGoal} minutes</p>
    </div>
  );
}
