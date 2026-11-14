import { lazy } from "react";
import type { ComponentDocumentation } from "./types";
import attachmentCode from "./previews/attachment.tsx?raw";
import bubbleCode from "./previews/bubble.tsx?raw";
import codeBlockCode from "./previews/code-block.tsx?raw";
import markerCode from "./previews/marker.tsx?raw";
import messageCode from "./previews/message.tsx?raw";
import messageScrollerCode from "./previews/message-scroller.tsx?raw";
import questionnaireCode from "./previews/questionnaire.tsx?raw";
import traceCode from "./previews/trace.tsx?raw";

export const extendedExamples = {
  attachment: {
    examples: [
      {
        id: "basic",
        title: "Attachment",
        description:
          "A file attachment with metadata, preview, and removal actions.",
        Preview: lazy(() => import("./previews/attachment")),
        code: attachmentCode,
      },
    ],
    install: "attachment",
  },
  bubble: {
    examples: [
      {
        id: "basic",
        title: "Bubble",
        description: "An aligned conversation bubble for text and actions.",
        Preview: lazy(() => import("./previews/bubble")),
        code: bubbleCode,
      },
    ],
    install: "bubble",
  },
  "code-block": {
    examples: [
      {
        id: "basic",
        title: "Code Block",
        description:
          "A code panel with a filename, copy action, and optional highlighting.",
        Preview: lazy(() => import("./previews/code-block")),
        code: codeBlockCode,
      },
    ],
    install: "code-block",
  },
  marker: {
    examples: [
      {
        id: "basic",
        title: "Marker",
        description:
          "A labeled separator or border marking a point in a conversation.",
        Preview: lazy(() => import("./previews/marker")),
        code: markerCode,
      },
    ],
    install: "marker",
  },
  message: {
    examples: [
      {
        id: "basic",
        title: "Message",
        description:
          "A conversation message with an avatar, content, and actions.",
        Preview: lazy(() => import("./previews/message")),
        code: messageCode,
      },
    ],
    install: "message bubble",
  },
  "message-scroller": {
    examples: [
      {
        id: "basic",
        title: "Message Scroller",
        description: "A scrollable conversation with a jump-to-latest control.",
        Preview: lazy(() => import("./previews/message-scroller")),
        code: messageScrollerCode,
      },
    ],
    install: "message-scroller bubble",
  },
  questionnaire: {
    examples: [
      {
        id: "basic",
        title: "Questionnaire",
        description:
          "A multi-step questionnaire with choices, freeform answers, and navigation.",
        Preview: lazy(() => import("./previews/questionnaire")),
        code: questionnaireCode,
      },
    ],
    install: "questionnaire",
  },
  trace: {
    examples: [
      {
        id: "basic",
        title: "Trace",
        description:
          "An expandable timeline of steps, status, and supporting details.",
        Preview: lazy(() => import("./previews/trace")),
        code: traceCode,
      },
    ],
    install: "trace",
  },
} satisfies Record<string, ComponentDocumentation>;
