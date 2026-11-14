import { useState } from "react";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { Button } from "@/components/ui/button";

const questions = [
  {
    name: "format",
    required: true,
    prompt: "How do you like to take notes?",
    description: "Choose a format or write your own.",
    choices: [
      { value: "markdown", label: "Markdown" },
      { value: "plain-text", label: "Plain text" },
    ],
  },
  {
    name: "cadence",
    required: false,
    prompt: "When do you review your notes?",
    description: "Choose a schedule, or skip this question.",
    choices: [
      { value: "daily", label: "Every day" },
      { value: "weekly", label: "Once a week" },
    ],
  },
];

export default function Preview() {
  const [answers, setAnswers] = useState<string | null>(null);
  return (
    <div className="w-full max-w-sm">
      {answers === null ? (
        <Questionnaire
          items={questions}
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setAnswers(
              `Format: ${data.get("format") || "Unspecified"}. Review: ${data.get("cadence") || "Skipped"}.`,
            );
          }}
        >
          <QuestionnaireProgress />
          {questions.map((question) => (
            <QuestionnaireItem
              key={question.name}
              name={question.name}
              required={question.required}
            >
              <QuestionnaireTitle>{question.prompt}</QuestionnaireTitle>
              <QuestionnaireDescription>
                {question.description}
              </QuestionnaireDescription>
              <QuestionnaireChoices>
                {question.choices.map((choice) => (
                  <QuestionnaireChoice value={choice.value} key={choice.value}>
                    {choice.label}
                  </QuestionnaireChoice>
                ))}
                {question.name === "format" && (
                  <QuestionnaireInput
                    aria-label="Another note format"
                    placeholder="Another format..."
                  />
                )}
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>
          ))}
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip />
            <QuestionnaireNext />
            <QuestionnaireSubmit>Save preferences</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      ) : (
        <div className="grid gap-4">
          <p role="status">{answers}</p>
          <Button variant="outline" onClick={() => setAnswers(null)}>
            Start again
          </Button>
        </div>
      )}
    </div>
  );
}
