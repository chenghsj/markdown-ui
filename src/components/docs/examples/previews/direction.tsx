import { useState } from "react";
import { DirectionProvider } from "@/components/ui/direction";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [direction, setDirection] = useState<"ltr" | "rtl">("rtl");
  return (
    <div className="grid gap-4">
      <Button onClick={() => setDirection(direction === "rtl" ? "ltr" : "rtl")}>
        Direction: {direction.toUpperCase()}
      </Button>
      <DirectionProvider dir={direction}>
        <div dir={direction}>
          <Tabs defaultValue="first">
            <TabsList>
              <TabsTrigger value="first">الأول</TabsTrigger>
              <TabsTrigger value="second">الثاني</TabsTrigger>
            </TabsList>
            <TabsContent value="first">First panel</TabsContent>
            <TabsContent value="second">Second panel</TabsContent>
          </Tabs>
        </div>
      </DirectionProvider>
    </div>
  );
}
