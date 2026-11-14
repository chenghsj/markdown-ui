import type { ComponentSlug } from "@/lib/catalog";
import type { ComponentDocumentation } from "./types";
import { layoutExamples } from "./layout";
import { formExamples } from "./forms";
import { overlayExamples } from "./overlays";
import { extendedExamples } from "./extended";

export const examples: Record<ComponentSlug, ComponentDocumentation> = {
  ...layoutExamples,
  ...formExamples,
  ...overlayExamples,
  ...extendedExamples,
};
