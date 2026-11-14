import type { ComponentType } from "react";

export type ComponentExample = {
  id: string;
  title: string;
  description: string;
  Preview: ComponentType;
  code: string;
};

export type SetupStep = {
  title: string;
  description: string;
  code: string;
};

export type ComponentDocumentation = {
  examples: readonly [ComponentExample, ...ComponentExample[]];
  install?: string;
  setup?: readonly SetupStep[];
  usage?: string;
  notes?: readonly string[];
};
