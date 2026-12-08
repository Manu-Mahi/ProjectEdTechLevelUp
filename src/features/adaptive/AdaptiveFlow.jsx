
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
    difficulty: q.difficulty === "Difficult" ? "Hard" : (q.difficulty || "Easy"),
    points: draft?.points?.[course]?.[q.difficulty],  
  }));

    // Save the latest review questions and point values
  const savePreview = (list) => {
    const updatedDraft = {
      ...draft,
      course,
      questions: {
        ...(draft?.questions || {}),
        [course]: list.map((q) => ({
          ...q,
          question: q.text,
        })),
      },
      points: {
        ...(draft?.points || {}),
        [course]: {
          ...(draft?.points?.[course] || {}),
        },
      },
    };

    setDraft(updatedDraft);
    localStorage.setItem(
      `adaptiveDraft-${exam}`,
      JSON.stringify(updatedDraft)
    );
  };
    // Remove a question from the draft and save the deletion
  const deleteFromDraft = (id) => {
    const updatedDraft = {
      ...draft,
      questions: {
        ...draft?.questions,
        [course]: (draft?.questions?.[course] || []).filter(
          (q) => q.id !== id
        ),
      },
    };

    setDraft(updatedDraft);

    localStorage.setItem(
      `adaptiveDraft-${exam}`,
      JSON.stringify(updatedDraft)
    );
  };

  return (
    <>
      {/*Dashboard - Select an exam*/}
      {screen === "dashboard" && (
        <AdaptiveDashboard
          onSelectExam={(name) => {
            let savedDraft = null;

            try {
              savedDraft = JSON.parse(
                localStorage.getItem(`adaptiveDraft-${name}`)
              );
            } catch {
              savedDraft = null;  
            }

            setExam(name);
            setDraft(savedDraft);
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
            onSaveDraft={(data) => {
              setDraft(data);
              localStorage.setItem(
                `adaptiveDraft-${exam}`,
                JSON.stringify(data)
              );
            }}
            onPrevious={() => setScreen("dashboard")}
            draftSaved={Boolean(draft)}
            onPreview={(data) => {
              setDraft(data);
              setEditQuestionId(null);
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
          draftSaved={Boolean(draft)}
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