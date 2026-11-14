import { useState } from "react";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarCheckboxItem,
} from "@/components/ui/menubar";

export default function MenubarPreview() {
  const [showToolbar, setShowToolbar] = useState(true);
  const [action, setAction] = useState("Ready");
  return (
    <div className="grid gap-3">
      <Menubar aria-label="Document menu">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setAction("New document created")}>
              New document
            </MenubarItem>
            <MenubarItem onSelect={() => setAction("Document saved")}>
              Save
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem
              checked={showToolbar}
              onCheckedChange={(checked) => setShowToolbar(checked === true)}
            >
              Show toolbar
            </MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p role="status">
        {action}. Toolbar {showToolbar ? "visible" : "hidden"}.
      </p>
    </div>
  );
}
