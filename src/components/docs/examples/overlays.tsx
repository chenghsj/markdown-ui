import dialogScrollableCode from "./previews/dialog-scrollable.tsx?raw";
import drawerResponsiveCode from "./previews/drawer-responsive.tsx?raw";
import sheetSidesCode from "./previews/sheet-sides.tsx?raw";
import { lazy } from "react";
import type { ComponentDocumentation } from "./types";
import accordionCode from "./previews/accordion.tsx?raw";
import alertDialogCode from "./previews/alert-dialog.tsx?raw";
import collapsibleCode from "./previews/collapsible.tsx?raw";
import comboboxCode from "./previews/combobox.tsx?raw";
import commandCode from "./previews/command.tsx?raw";
import contextMenuCode from "./previews/context-menu.tsx?raw";
import dialogCode from "./previews/dialog.tsx?raw";
import drawerCode from "./previews/drawer.tsx?raw";
import dropdownMenuCode from "./previews/dropdown-menu.tsx?raw";
import hoverCardCode from "./previews/hover-card.tsx?raw";
import menubarCode from "./previews/menubar.tsx?raw";
import navigationMenuCode from "./previews/navigation-menu.tsx?raw";
import popoverCode from "./previews/popover.tsx?raw";
import sheetCode from "./previews/sheet.tsx?raw";
import tooltipCode from "./previews/tooltip.tsx?raw";
import toastCode from "./previews/toast.tsx?raw";

const notificationSetup = [
  {
    title: "Mount the Toaster once",
    description:
      "Render Toaster beside your app in the application root before calling toast. This documentation site already mounts one. Keep a single Toaster instance for these examples.",
    code: `import { Toaster } from "@/components/ui/toast";
import App from "./App";

export default function Root() {
  return (
    <>
      <App />
      <Toaster />
    </>
  );
}`,
  },
];

const NavigationMenuPreview = lazy(() => import("./previews/navigation-menu"));
function NavigationMenuDemo() {
  return <NavigationMenuPreview docsBase={import.meta.env.BASE_URL} />;
}

export const overlayExamples = {
  accordion: {
    examples: [
      {
        id: "basic",
        title: "Accordion",
        description:
          "A vertically stacked set of interactive headings that reveal content.",
        Preview: lazy(() => import("./previews/accordion")),
        code: accordionCode,
      },
    ],
  },
  "alert-dialog": {
    examples: [
      {
        id: "basic",
        title: "Alert Dialog",
        description: "A modal dialog for decisions that require a response.",
        Preview: lazy(() => import("./previews/alert-dialog")),
        code: alertDialogCode,
      },
    ],
  },
  collapsible: {
    examples: [
      {
        id: "basic",
        title: "Collapsible",
        description: "An interactive region that expands and collapses.",
        Preview: lazy(() => import("./previews/collapsible")),
        code: collapsibleCode,
      },
    ],
  },
  combobox: {
    examples: [
      {
        id: "basic",
        title: "Combobox",
        description: "A searchable list of selectable options.",
        Preview: lazy(() => import("./previews/combobox")),
        code: comboboxCode,
      },
    ],
  },
  command: {
    examples: [
      {
        id: "basic",
        title: "Command",
        description: "A command menu with keyboard navigation.",
        Preview: lazy(() => import("./previews/command")),
        code: commandCode,
      },
    ],
    notes: [
      "Commands update the local status text to demonstrate selection. They do not open application pages or create documents.",
    ],
  },
  "context-menu": {
    examples: [
      {
        id: "basic",
        title: "Context Menu",
        description: "A menu opened with a context action.",
        Preview: lazy(() => import("./previews/context-menu")),
        code: contextMenuCode,
      },
    ],
    notes: [
      "Copy link and Open preview are simulated actions that update the status text. This example does not write to the clipboard or open another page.",
    ],
  },
  dialog: {
    examples: [
      {
        id: "basic",
        title: "Dialog",
        description: "A modal window with focus management.",
        Preview: lazy(() => import("./previews/dialog")),
        code: dialogCode,
      },
      {
        id: "scrollable",
        title: "Scrollable content and fixed footer",
        description:
          "Scroll a long guide while its header and action footer stay visible.",
        Preview: lazy(() => import("./previews/dialog-scrollable")),
        code: dialogScrollableCode,
      },
    ],
  },
  drawer: {
    examples: [
      {
        id: "basic",
        title: "Drawer",
        description: "A panel that slides from the edge of the screen.",
        Preview: lazy(() => import("./previews/drawer")),
        code: drawerCode,
      },
      {
        id: "responsive",
        title: "Responsive dialog and drawer",
        description:
          "Edit the same form in a dialog on wide screens and a drawer below 768px.",
        Preview: lazy(() => import("./previews/drawer-responsive")),
        code: drawerResponsiveCode,
      },
    ],
    install: "drawer dialog",
    notes: [
      "The responsive example uses matchMedia through useSyncExternalStore. Its media subscription is included in the copied source, so no separate hook is required.",
    ],
  },
  "dropdown-menu": {
    examples: [
      {
        id: "basic",
        title: "Dropdown Menu",
        description: "A menu of actions opened by a button.",
        Preview: lazy(() => import("./previews/dropdown-menu")),
        code: dropdownMenuCode,
      },
    ],
  },
  "hover-card": {
    examples: [
      {
        id: "basic",
        title: "Hover Card",
        description: "A preview of linked content available on hover or focus.",
        Preview: lazy(() => import("./previews/hover-card")),
        code: hoverCardCode,
      },
    ],
  },
  menubar: {
    examples: [
      {
        id: "basic",
        title: "Menubar",
        description: "A persistent menu for application commands.",
        Preview: lazy(() => import("./previews/menubar")),
        code: menubarCode,
      },
    ],
    notes: [
      "New document and Save demonstrate menu selection through local feedback. They do not create or persist documents.",
    ],
  },
  "navigation-menu": {
    examples: [
      {
        id: "basic",
        title: "Navigation Menu",
        description:
          "A collection of navigation links with optional disclosure.",
        Preview: NavigationMenuDemo,
        code: navigationMenuCode,
      },
    ],
  },
  popover: {
    examples: [
      {
        id: "basic",
        title: "Popover",
        description: "A floating panel anchored to a trigger.",
        Preview: lazy(() => import("./previews/popover")),
        code: popoverCode,
      },
    ],
  },
  sheet: {
    examples: [
      {
        id: "basic",
        title: "Sheet",
        description: "A dialog panel positioned at the edge of the viewport.",
        Preview: lazy(() => import("./previews/sheet")),
        code: sheetCode,
      },
      {
        id: "sides",
        title: "Sheet sides",
        description:
          "Open a panel from each edge and return focus to its trigger.",
        Preview: lazy(() => import("./previews/sheet-sides")),
        code: sheetSidesCode,
      },
    ],
  },
  tooltip: {
    examples: [
      {
        id: "basic",
        title: "Tooltip",
        description:
          "Additional information displayed on hover or keyboard focus.",
        Preview: lazy(() => import("./previews/tooltip")),
        code: tooltipCode,
      },
    ],
  },
  toast: {
    examples: [
      {
        id: "basic",
        title: "Toast",
        description: "Transient notifications with optional actions.",
        Preview: lazy(() => import("./previews/toast")),
        code: toastCode,
      },
    ],
    setup: notificationSetup,
    notes: [
      "Mount a single Toaster in your app root before calling toast. The Undo action demonstrates local feedback.",
    ],
  },
} satisfies Record<string, ComponentDocumentation>;
