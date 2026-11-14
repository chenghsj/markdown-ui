import { useState } from "react";
import { Bookmark } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [separator, setSeparator] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Marker variant={separator ? "separator" : "border"}>
        <MarkerIcon>
          <Bookmark />
        </MarkerIcon>
        <MarkerContent>Today · Reading session</MarkerContent>
      </Marker>
      <p>Continue from your last note.</p>
      <Button variant="outline" onClick={() => setSeparator(!separator)}>
        Use {separator ? "border" : "separator"} marker
      </Button>
    </div>
  );
}
