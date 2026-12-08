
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
  const [draft, setDraft] = useState(null);
  // The question whose edit menu should open when the editor appears
  const [editQuestionId, setEditQuestionId] = useState(null);

  // Get the selected course
  const course = draft?.course || (
    exam === "Chemistry Exam 1" ? "CHEM 4321.01" : "BIO 4321.01"
  );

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

  // Remove a question from the draft as soon as it is deleted in the preview
  const deleteFromDraft = (id) => {
    setDraft((previous) => ({
      ...previous,
      questions: {
        ...previous.questions,
        [course]: (previous.questions?.[course] || []).filter(
          (q) => q.id !== id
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
            setEditQuestionId(null);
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
            openEditId={editQuestionId}
            onSaveDraft={setDraft}
            onPreview={(data) => {
              setDraft(data);
              setEditQuestionId(null);
              setScreen("preview");
            }}
            
          />

          <button onClick={() => setScreen("dashboard")}>
            Back to Dashboard
          </button>
        </>
      )}

      {/*Preview - Review questions before publishing*/}
      {screen === "preview" && (
        <QuestionPreview
          course={course}
          examName={exam}
          questions={previewQuestions}
          onBack={() => {
            setEditQuestionId(null);
            setScreen("editor");
          }}
          onEdit={(question) => {
            setEditQuestionId(question.id);
            setScreen("editor");
          }}
          onDelete={deleteFromDraft}
          onSaveDraft={savePreview}
          onPublish={(list) => {
            savePreview(list);
            setScreen("success");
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