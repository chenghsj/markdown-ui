import avatarExamplesCode from "./previews/avatar-examples.tsx?raw";
import buttonVariantsCode from "./previews/button-variants.tsx?raw";
import buttonSizesCode from "./previews/button-sizes.tsx?raw";
import chartSeriesCode from "./previews/chart-series.tsx?raw";
import chartLineCode from "./previews/chart-line.tsx?raw";
import { lazy } from "react";
import type { ComponentDocumentation } from "./types";
import alertCode from "./previews/alert.tsx?raw";
import aspectRatioCode from "./previews/aspect-ratio.tsx?raw";
import avatarCode from "./previews/avatar.tsx?raw";
import badgeCode from "./previews/badge.tsx?raw";
import breadcrumbCode from "./previews/breadcrumb.tsx?raw";
import buttonGroupCode from "./previews/button-group.tsx?raw";
import buttonCode from "./previews/button.tsx?raw";
import cardCode from "./previews/card.tsx?raw";
import carouselCode from "./previews/carousel.tsx?raw";
import chartCode from "./previews/chart.tsx?raw";
import dataTableCode from "./previews/data-table.tsx?raw";
import directionCode from "./previews/direction.tsx?raw";
import emptyCode from "./previews/empty.tsx?raw";
import itemCode from "./previews/item.tsx?raw";
import kbdCode from "./previews/kbd.tsx?raw";
import paginationCode from "./previews/pagination.tsx?raw";
import progressCode from "./previews/progress.tsx?raw";
import resizableCode from "./previews/resizable.tsx?raw";
import scrollAreaCode from "./previews/scroll-area.tsx?raw";
import separatorCode from "./previews/separator.tsx?raw";
import sidebarCode from "./previews/sidebar.tsx?raw";
import skeletonCode from "./previews/skeleton.tsx?raw";
import spinnerCode from "./previews/spinner.tsx?raw";
import tableCode from "./previews/table.tsx?raw";
import tabsCode from "./previews/tabs.tsx?raw";

const BreadcrumbPreview = lazy(() => import("./previews/breadcrumb"));
function BreadcrumbDemo() {
  return <BreadcrumbPreview docsBase={import.meta.env.BASE_URL} />;
}

const ItemPreview = lazy(() => import("./previews/item"));
function ItemDemo() {
  return <ItemPreview docsBase={import.meta.env.BASE_URL} />;
}

const SidebarPreview = lazy(() => import("./previews/sidebar"));
function SidebarDemo() {
  return <SidebarPreview docsBase={import.meta.env.BASE_URL} />;
}

export const layoutExamples = {
  alert: {
    examples: [
      {
        id: "basic",
        title: "Alert",
        description:
          "Displays a callout for information that deserves attention.",
        Preview: lazy(() => import("./previews/alert")),
        code: alertCode,
      },
    ],
  },
  "aspect-ratio": {
    examples: [
      {
        id: "basic",
        title: "Aspect Ratio",
        description: "Displays content within a desired width-to-height ratio.",
        Preview: lazy(() => import("./previews/aspect-ratio")),
        code: aspectRatioCode,
      },
    ],
  },
  avatar: {
    examples: [
      {
        id: "basic",
        title: "Avatar",
        description: "An image or initials representing a person.",
        Preview: lazy(() => import("./previews/avatar")),
        code: avatarCode,
      },
      {
        id: "images-and-groups",
        title: "Images, sizes, and groups",
        description:
          "Use a local image, initials fallback, presence badge, and an avatar group with a count.",
        Preview: lazy(() => import("./previews/avatar-examples")),
        code: avatarExamplesCode,
      },
    ],
    notes: [
      "The image example embeds a local SVG data URL, so it makes no remote image requests. Fallback initials remain available when an image cannot load.",
    ],
  },
  badge: {
    examples: [
      {
        id: "basic",
        title: "Badge",
        description: "A small label for status or metadata.",
        Preview: lazy(() => import("./previews/badge")),
        code: badgeCode,
      },
    ],
  },
  breadcrumb: {
    examples: [
      {
        id: "basic",
        title: "Breadcrumb",
        description: "Shows the path to the current page.",
        Preview: BreadcrumbDemo,
        code: breadcrumbCode,
      },
    ],
  },
  "button-group": {
    examples: [
      {
        id: "basic",
        title: "Button Group",
        description:
          "A group of related buttons with a shared visual boundary.",
        Preview: lazy(() => import("./previews/button-group")),
        code: buttonGroupCode,
      },
    ],
  },
  button: {
    examples: [
      {
        id: "basic",
        title: "Button",
        description: "A control that triggers an action or follows a link.",
        Preview: lazy(() => import("./previews/button")),
        code: buttonCode,
      },
      {
        id: "variants",
        title: "Variants",
        description:
          "Compare every supported button variant, including destructive and link styles.",
        Preview: lazy(() => import("./previews/button-variants")),
        code: buttonVariantsCode,
      },
      {
        id: "sizes",
        title: "Sizes, icons, and loading",
        description:
          "Compare sizes, labelled icon buttons, a loading state, and link composition with asChild.",
        Preview: lazy(() => import("./previews/button-sizes")),
        code: buttonSizesCode,
      },
    ],
    notes: [
      "Bracketed labels echo Markdown link syntax. Primary text actions use bold type and invert on hover or keyboard focus; icon-only buttons keep their compact shape.",
      "Give every icon-only button an accessible name. Use asChild with an anchor for navigation, and a button for actions.",
    ],
  },
  card: {
    examples: [
      {
        id: "basic",
        title: "Card",
        description: "Groups related content and actions.",
        Preview: lazy(() => import("./previews/card")),
        code: cardCode,
      },
    ],
  },
  carousel: {
    examples: [
      {
        id: "basic",
        title: "Carousel",
        description: "A sequence of slides with previous and next controls.",
        Preview: lazy(() => import("./previews/carousel")),
        code: carouselCode,
      },
    ],
  },
  chart: {
    examples: [
      {
        id: "basic",
        title: "Chart",
        description: "Accessible charts built with Recharts.",
        Preview: lazy(() => import("./previews/chart")),
        code: chartCode,
      },
      {
        id: "series-and-legend",
        title: "Multiple series and legend",
        description:
          "Compare two series with a legend and a customised tooltip.",
        Preview: lazy(() => import("./previews/chart-series")),
        code: chartSeriesCode,
      },
      {
        id: "line",
        title: "Line chart",
        description:
          "Use the same chart configuration with a line chart and an accessible data layer.",
        Preview: lazy(() => import("./previews/chart-line")),
        code: chartLineCode,
      },
    ],
    notes: [
      "Keep each data key in ChartConfig. Legend and tooltip labels use that configuration, and each chart enables the Recharts accessibility layer.",
    ],
  },
  "data-table": {
    examples: [
      {
        id: "basic",
        title: "Data Table",
        description: "A sortable table built with TanStack Table.",
        Preview: lazy(() => import("./previews/data-table")),
        code: dataTableCode,
      },
    ],
    install: "table dropdown-menu checkbox",
    usage:
      "This example uses TanStack Table v8. Install @tanstack/react-table@8 and copy the Code tab. Search by document name, select rows, hide columns, sort words, and move between pages. Filtering resets the current page.",
    notes: [
      "Selected rows remain selected across pages. Row actions show document details locally; no server is contacted.",
    ],
  },
  direction: {
    examples: [
      {
        id: "basic",
        title: "Direction",
        description: "Sets the text and interaction direction for a subtree.",
        Preview: lazy(() => import("./previews/direction")),
        code: directionCode,
      },
    ],
  },
  empty: {
    examples: [
      {
        id: "basic",
        title: "Empty",
        description: "Guidance for a view with no content yet.",
        Preview: lazy(() => import("./previews/empty")),
        code: emptyCode,
      },
    ],
  },
  item: {
    examples: [
      {
        id: "basic",
        title: "Item",
        description: "A flexible row of content, metadata, and actions.",
        Preview: ItemDemo,
        code: itemCode,
      },
    ],
  },
  kbd: {
    examples: [
      {
        id: "basic",
        title: "Kbd",
        description: "Displays a keyboard shortcut.",
        Preview: lazy(() => import("./previews/kbd")),
        code: kbdCode,
      },
    ],
  },
  pagination: {
    examples: [
      {
        id: "basic",
        title: "Pagination",
        description: "Navigation between pages of content.",
        Preview: lazy(() => import("./previews/pagination")),
        code: paginationCode,
      },
    ],
  },
  progress: {
    examples: [
      {
        id: "basic",
        title: "Progress",
        description: "Shows how far a task has advanced.",
        Preview: lazy(() => import("./previews/progress")),
        code: progressCode,
      },
    ],
  },
  resizable: {
    examples: [
      {
        id: "basic",
        title: "Resizable",
        description: "Panels that users can resize with a draggable handle.",
        Preview: lazy(() => import("./previews/resizable")),
        code: resizableCode,
      },
    ],
  },
  "scroll-area": {
    examples: [
      {
        id: "basic",
        title: "Scroll Area",
        description: "A scrollable region with custom scrollbars.",
        Preview: lazy(() => import("./previews/scroll-area")),
        code: scrollAreaCode,
      },
    ],
  },
  separator: {
    examples: [
      {
        id: "basic",
        title: "Separator",
        description: "A visual or semantic divider between content.",
        Preview: lazy(() => import("./previews/separator")),
        code: separatorCode,
      },
    ],
  },
  sidebar: {
    examples: [
      {
        id: "basic",
        title: "Sidebar",
        description: "A composable sidebar with collapsible navigation.",
        Preview: SidebarDemo,
        code: sidebarCode,
      },
    ],
    usage:
      "Copy the provider, sidebar, trigger, and content together. SidebarTrigger and Ctrl/Cmd+B use the provider state. At narrow widths, the trigger opens the mobile Sheet.",
    notes: [
      "The relative positioning classes keep the desktop sidebar inside this documentation preview. A full application can use the component’s default fixed positioning.",
    ],
  },
  skeleton: {
    examples: [
      {
        id: "basic",
        title: "Skeleton",
        description: "A placeholder shown while content is loading.",
        Preview: lazy(() => import("./previews/skeleton")),
        code: skeletonCode,
      },
    ],
  },
  spinner: {
    examples: [
      {
        id: "basic",
        title: "Spinner",
        description: "An animated indication that work is in progress.",
        Preview: lazy(() => import("./previews/spinner")),
        code: spinnerCode,
      },
    ],
  },
  table: {
    examples: [
      {
        id: "basic",
        title: "Table",
        description: "A responsive table for structured information.",
        Preview: lazy(() => import("./previews/table")),
        code: tableCode,
      },
    ],
  },
  tabs: {
    examples: [
      {
        id: "basic",
        title: "Tabs",
        description: "Panels of content displayed one at a time.",
        Preview: lazy(() => import("./previews/tabs")),
        code: tabsCode,
      },
    ],
  },
} satisfies Record<string, ComponentDocumentation>;
