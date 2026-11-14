import fieldFormCode from "./previews/field-form.tsx?raw";
import calendarRangeCode from "./previews/calendar-range.tsx?raw";
import datePickerRangeCode from "./previews/date-picker-range.tsx?raw";
import datePickerInputCode from "./previews/date-picker-input.tsx?raw";
import { lazy } from "react";
import type { ComponentDocumentation } from "./types";
import checkboxCode from "./previews/checkbox.tsx?raw";
import radioGroupCode from "./previews/radio-group.tsx?raw";
import selectCode from "./previews/select.tsx?raw";
import nativeSelectCode from "./previews/native-select.tsx?raw";
import textareaCode from "./previews/textarea.tsx?raw";
import inputOtpCode from "./previews/input-otp.tsx?raw";
import inputGroupCode from "./previews/input-group.tsx?raw";
import fieldCode from "./previews/field.tsx?raw";
import labelCode from "./previews/label.tsx?raw";
import inputCode from "./previews/input.tsx?raw";
import switchCode from "./previews/switch.tsx?raw";
import sliderCode from "./previews/slider.tsx?raw";
import toggleCode from "./previews/toggle.tsx?raw";
import toggleGroupCode from "./previews/toggle-group.tsx?raw";
import calendarCode from "./previews/calendar.tsx?raw";
import datePickerCode from "./previews/date-picker.tsx?raw";

export const formExamples = {
  checkbox: {
    examples: [
      {
        id: "basic",
        title: "Checkbox",
        description: "A control that selects or clears an option.",
        Preview: lazy(() => import("./previews/checkbox")),
        code: checkboxCode,
      },
    ],
  },
  "radio-group": {
    examples: [
      {
        id: "basic",
        title: "Radio Group",
        description: "A set of options where one value can be selected.",
        Preview: lazy(() => import("./previews/radio-group")),
        code: radioGroupCode,
      },
    ],
  },
  select: {
    examples: [
      {
        id: "basic",
        title: "Select",
        description: "A menu for selecting one value.",
        Preview: lazy(() => import("./previews/select")),
        code: selectCode,
      },
    ],
  },
  "native-select": {
    examples: [
      {
        id: "basic",
        title: "Native Select",
        description: "A select control using the browser’s native interface.",
        Preview: lazy(() => import("./previews/native-select")),
        code: nativeSelectCode,
      },
    ],
  },
  textarea: {
    examples: [
      {
        id: "basic",
        title: "Textarea",
        description: "A multiline text field.",
        Preview: lazy(() => import("./previews/textarea")),
        code: textareaCode,
      },
    ],
  },
  "input-otp": {
    examples: [
      {
        id: "basic",
        title: "Input OTP",
        description: "A set of fields for a one-time passcode.",
        Preview: lazy(() => import("./previews/input-otp")),
        code: inputOtpCode,
      },
    ],
  },
  "input-group": {
    examples: [
      {
        id: "basic",
        title: "Input Group",
        description: "A field with grouped text, icons, or actions.",
        Preview: lazy(() => import("./previews/input-group")),
        code: inputGroupCode,
      },
    ],
  },
  field: {
    examples: [
      {
        id: "basic",
        title: "Field",
        description: "Accessible structure for labeled form controls.",
        Preview: lazy(() => import("./previews/field")),
        code: fieldCode,
      },
      {
        id: "form",
        title: "Responsive profile form",
        description:
          "Submit a complete form with associated errors, select and switch controls, and reset.",
        Preview: lazy(() => import("./previews/field-form")),
        code: fieldFormCode,
      },
    ],
    install: "field checkbox native-select switch",
    notes: [
      "The complete form validates on submit and associates errors with their inputs. This example keeps saved values local and does not require a form library.",
    ],
  },
  label: {
    examples: [
      {
        id: "basic",
        title: "Label",
        description: "An accessible label associated with a form control.",
        Preview: lazy(() => import("./previews/label")),
        code: labelCode,
      },
    ],
  },
  input: {
    examples: [
      {
        id: "basic",
        title: "Input",
        description: "A text field for entering a short value.",
        Preview: lazy(() => import("./previews/input")),
        code: inputCode,
      },
    ],
  },
  switch: {
    examples: [
      {
        id: "basic",
        title: "Switch",
        description: "A control that turns a setting on or off.",
        Preview: lazy(() => import("./previews/switch")),
        code: switchCode,
      },
    ],
  },
  slider: {
    examples: [
      {
        id: "basic",
        title: "Slider",
        description: "A control for selecting a value within a range.",
        Preview: lazy(() => import("./previews/slider")),
        code: sliderCode,
      },
    ],
  },
  toggle: {
    examples: [
      {
        id: "basic",
        title: "Toggle",
        description: "A button with an on or off state.",
        Preview: lazy(() => import("./previews/toggle")),
        code: toggleCode,
      },
    ],
  },
  "toggle-group": {
    examples: [
      {
        id: "basic",
        title: "Toggle Group",
        description: "A set of toggle buttons with shared selection behavior.",
        Preview: lazy(() => import("./previews/toggle-group")),
        code: toggleGroupCode,
      },
    ],
  },
  calendar: {
    examples: [
      {
        id: "basic",
        title: "Calendar",
        description: "A calendar for selecting a date.",
        Preview: lazy(() => import("./previews/calendar")),
        code: calendarCode,
      },
      {
        id: "range",
        title: "Range and month selection",
        description:
          "Select a range across two months and use month and year dropdowns.",
        Preview: lazy(() => import("./previews/calendar-range")),
        code: calendarRangeCode,
      },
    ],
    notes: [
      "The basic calendar disables weekends. The range example shows independent month and year selection; it does not apply that weekday restriction.",
    ],
  },
  "date-picker": {
    examples: [
      {
        id: "basic",
        title: "Date Picker",
        description: "A popover calendar for selecting a date.",
        Preview: lazy(() => import("./previews/date-picker")),
        code: datePickerCode,
      },
      {
        id: "range",
        title: "Date range picker",
        description: "Choose a start and end date in a popover.",
        Preview: lazy(() => import("./previews/date-picker-range")),
        code: datePickerRangeCode,
      },
      {
        id: "input",
        title: "Date and time inputs",
        description:
          "Schedule a local date and time with native inputs, validation, and reset.",
        Preview: lazy(() => import("./previews/date-picker-input")),
        code: datePickerInputCode,
      },
    ],
    notes: [
      "The date and time input example preserves the local values entered by the user. Add an explicit time zone policy before sending dates to a server.",
    ],
  },
} satisfies Record<string, ComponentDocumentation>;
