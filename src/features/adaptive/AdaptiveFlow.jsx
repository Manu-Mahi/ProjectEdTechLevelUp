
// Adding imports
import { useState } from "react";
import AdaptiveDashboard from "./AdaptiveDashboard";
import QuestionEditor from "./QuestionEditor";
import QuestionPreview from "./QuestionPreview";
import AdaptiveSuccess from "./AdaptiveSuccess";

export default function AdaptiveFlow() {

  // Tracking the current screen, selected exam and saved draft
  const [screen, setScreen] = useState("dashboard");
  const [exam, setExam] = useState("");
  const [draft, setDraft] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("adaptiveAssessmentDraft"));
  } catch {
    return null;
  }
});

  // Get the selected course
  const course =
   exam === "Chemistry Exam 1" ? "CHEM 4321.01" : "BIO 4321.01";

  // Format editor questions for the preview
  const previewQuestions = (draft?.questions?.[course] || []).map((q) => ({
    ...q,
    text: q.question,
    difficulty: q.difficulty === "Difficult" ? "Hard" : q.difficulty,
    points: draft?.points?.[course]?.[q.difficulty],  
  }));

  // Save changes made in the preview
  const savePreview = (list) => {
    setDraft((previous) => ({
      ...previous,
      questions: {
        ...previous.questions,
        [course]: previous.questions[course].filter((q) =>
          list.some((item) => item.id === q.id)
        ),
      },
    }));
  };

  return (
    <>
      {/*Dashboard - Select an exam*/}
      {screen === "dashboard" && (
        <AdaptiveDashboard
          onSelectExam={(name) => {
            setExam(name);
            setScreen("editor");
          }}
        />
      )}
{/*Editor to manage questions & save drafts*/}
{screen === "editor" && (
  <>
    {/* Allows users to edit, save draft, preview and publish questions */}
    <QuestionEditor
          key={exam}
          initialCourse={course}
          initialQuestions={draft?.questions}
          initialPoints={draft?.points}
          onBack={() => setScreen("dashboard")}
          onSaveDraft={(data) => {
            const savedDraft = {
              ...data,
              draftSaved: true,
            };

            localStorage.setItem(
              "adaptiveAssessmentDraft",
              JSON.stringify(savedDraft)
            );

            setDraft(savedDraft);
          }}
          onPreview={(data) => {
            setDraft(data);
            setScreen("preview");
          }}
        />

          
        </>
      )}

      {/*Preview - Review questions before publishing*/}
      {screen === "preview" && (
        <QuestionPreview
          course={course}
          examName={exam}
          questions={previewQuestions}
          onBack={() => setScreen("editor")}
          onEdit={() => setScreen("editor")}
          onSaveDraft={savePreview}
          onPublish={(list) => {
              const shouldPublish = window.confirm(
                "Are you sure you want to publish this Adaptive Assessment? Students will be able to access the published assessment."
              );

              if (shouldPublish) {
                savePreview(list);
                setScreen("success");
              }
            }}
        />
      )}

      {/*Success - Confirmation after publishing*/}
      {screen === "success" && (
        <AdaptiveSuccess
          course={course}
          examName={exam}
          onReturn={() => setScreen("dashboard")}
        />
      )}
    </>
  );
}
