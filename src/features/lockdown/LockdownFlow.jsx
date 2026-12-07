
// Adding imports
import { useState } from "react";
import LockdownDashboard from "./LockdownDashboard";
import LockdownSetup from "./LockdownSetup";
import LockdownSuccess from "./LockdownSuccess";
import LockdownPreview from "./LockdownPreview";


// Initial material and their lock settings
// Initial material and their lock settings
const initialMaterials = [
  { id: 1, name: "Reading 1", locked: true, showInMaterials: true },
  { id: 2, name: "Reading 2", locked: false, showInMaterials: true },
  { id: 3, name: "Module 1", locked: true, showInMaterials: true },
];

export default function LockdownFlow() {
  // Keeping track if the current screen and lockdown settings
  const [screen, setScreen] = useState("dashboard");
  const [exam, setExam] = useState("Biology Exam 1");
  const [course, setCourse] = useState("BIO 4321.01");
  const [materials, setMaterials] = useState(initialMaterials);
  const [confirmed, setConfirmed] = useState(false);
  const [draft, setDraft] = useState(null);
  const [previewMaterials, setPreviewMaterials] = useState(initialMaterials);
  
  // Switching materials between locked and unlocked
  const toggleLock = (id) => {
    setMaterials((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, locked: !item.locked } : item
      )
    );
  };

  
  // Add new materials to the shared list
  const addMaterial = (material) => {
    setMaterials((previous) => [
      ...previous,
      {
        ...material,
        locked: material.isLocked ?? true,
        showInMaterials: true,
      },
    ]);
  };

  // Dashboard - select an exam
  if (screen === "dashboard") {
    return (
      <LockdownDashboard
        onSelectExam={(name, courseName) => {
          setExam(name);
          setCourse(courseName);
          setScreen("setup");
        }}
      />
    );
  }
  
  // setup to Choose which materials to lock
  if (screen === "setup") {
  return (
    <LockdownSetup
      initialCourse={course}
      materials={materials}
      onToggleLock={toggleLock}
      onUploadMaterial={addMaterial}
      onAddExistingMaterial={addMaterial}

      onSaveDraft={(data) => {
        setDraft(data);
      }}

      onPreview={(data) => {
        setPreviewMaterials(data.materials);
        setCourse(data.course);
        setConfirmed(false);
        setScreen("preview");
      }}
    />
  );
}


  // Preview 
 if (screen === "preview") {
  return (
   <LockdownPreview
      materials={previewMaterials}
      confirmed={confirmed}
      onBack={() => {
        setConfirmed(false);
        setScreen("setup");
      }}
      onConfirm={() => setConfirmed(true)}
      onPublish={() => setScreen("success")}
    />
  );
}
  // Success - show confirmation after publishing
  if (screen === "success") {
    return (
      <LockdownSuccess
        materials={materials}
        assignmentName={exam}
        courseName={course}
        dueDate={new Date("2026-11-16T23:59:00")}
        onBack={() => setScreen("setup")}
        onFinish={() => setScreen("dashboard")}
      />
    );
  }

  return null;
}
