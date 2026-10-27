
import { useState } from "react";
import LockdownDashboard from "./LockdownDashboard";
import LockdownSetup from "./LockdownSetup";
import LockdownSuccess from "./LockdownSuccess";
import "./lockdown.css";

const initialMaterials = [
  { id: 1, name: "Reading 1", locked: true, showInMaterials: true },
  { id: 2, name: "Reading 2", locked: false, showInMaterials: true },
  { id: 3, name: "Lecture 1", locked: true, showInMaterials: true },
];

export default function LockdownFlow() {
  const [screen, setScreen] = useState("dashboard");
  const [exam, setExam] = useState("Biology Exam 1");
  const [materials, setMaterials] = useState(initialMaterials);

  const toggleLock = (id) => {
    setMaterials((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, locked: !item.locked } : item
      )
    );
  };

  if (screen === "dashboard") {
    return (
      <LockdownDashboard
        onSelectExam={(name) => {
          setExam(name);
          setScreen("setup");
        }}
      />
    );
  }

  if (screen === "setup") {
    return (
      <LockdownSetup
        materials={materials}
        onToggleLock={toggleLock}
        onPreview={() => setScreen("preview")}
      />
    );
  }

  // Temporary preview until Member 4's component is merged
  if (screen === "preview") {
    return (
      <main className="lockdown-preview">
        <h1>Lockdown Preview</h1>
        <h2>{exam}</h2>

        <h3>Exam 1 Materials</h3>
        {materials.map((item) => (
          <p key={item.id}>
            {item.name}: {item.locked ? "Locked" : "Unlocked"}
          </p>
        ))}

        <button onClick={() => setScreen("setup")}>Back</button>
        <button onClick={() => setScreen("success")}>
          Confirm & Publish
        </button>
      </main>
    );
  }

  if (screen === "success") {
    return (
      <LockdownSuccess
        materials={materials}
        assignmentName={exam}
        courseName="BIO 4321.01"
        dueDate={new Date("2026-11-16T23:59:00")}
        onBack={() => setScreen("setup")}
        onFinish={() => setScreen("dashboard")}
      />
    );
  }

  return null;
}
