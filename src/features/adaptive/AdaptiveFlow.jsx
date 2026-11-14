
// Adding imports
import { useState } from "react";
import AdaptiveDashboard from "./AdaptiveDashboard";
import QuestionEditor from "./QuestionEditor";

export default function AdaptiveFlow() {
  
  // Tracking the current screen, selected exam and saved draft
  const [screen, setScreen] = useState("dashboard");
  const [exam, setExam] = useState("");
  const [draft, setDraft] = useState(null);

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
          <QuestionEditor
            key={exam}
            initialQuestions={draft?.questions}
            onSaveDraft={setDraft}
          />

          <button onClick={() => setScreen("dashboard")}>
            Back to Dashboard
          </button>
        </>
      )}
    </>
  );
}
