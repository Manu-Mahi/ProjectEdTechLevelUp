
// Adding imports
import { useState } from "react";
import SandboxDashboard from "./SandboxDashboard";
import SandboxSetup from "./SandboxSetup";
import SandboxGroups from "./SandboxGroups";
import SandboxRubric from "./SandboxRubric";
import SandboxSuccess from "./SandboxSuccess";

export default function SandboxFlow() {
  // Track the current screen and project details
  const [screen, setScreen] = useState("dashboard");

  const [setupData, setSetupData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sandboxSetupDraft")) || {};
    } catch {
      return {};
    }
  });

const [groups, setGroups] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("sandboxGroupsDraft")) || null;
  } catch {
    return null;
  }
});

  return (
    <>
      {/* Dashboard - Select a template */}
      {screen === "dashboard" && (
        <SandboxDashboard
          onSelectTemplate={() => setScreen("setup")}
        />
      )}

      {/* Setup - Enter project information */}
      {screen === "setup" && (
        <SandboxSetup
          initialData={setupData}
          onBack={() => setScreen("dashboard")}
        onConfirm={(data) => {
            const savedData = {
              ...data,
              draftSaved: true,
              resources: (data.resources || []).map((file) => ({
                name: file.name,
                size: file.size,
                type: file.type,
                lastModified: file.lastModified,
              })),
            };

            localStorage.setItem("sandboxSetupDraft", JSON.stringify(savedData));
            setSetupData(savedData);
                   }}
            onNext={(data) => {
            setSetupData((previous) => ({
              ...data,
              draftSaved: previous.draftSaved || false,
            }));
            setScreen("groups");
          }}
                  />
      )}

      {/* Groups - Create and manage groups */}
     {screen === "groups" && (
  <SandboxGroups
    groups={groups}
    onPrevious={() => setScreen("setup")}
    onSaveDraft={(updatedGroups) => {
      const savedGroups = updatedGroups.map((group) => ({
        ...group,
        members: group.members.map((member) => ({ ...member })),
      }));

      localStorage.setItem(
        "sandboxGroupsDraft",
        JSON.stringify(savedGroups)
      );

      setGroups(savedGroups);
    }}
    onNext={(updatedGroups) => {
      setGroups(updatedGroups);
      setScreen("rubric");
    }}
  />
)}

      {/* Rubric - Configure grading criteria */}
      {screen === "rubric" && (
        <SandboxRubric
          project={setupData}
          groups={groups}
          rubric={setupData.rubric}
          dueDate={setupData.dueDate}
          onPrevious={() => setScreen("groups")}
          onNext={(updatedRubric) => {
            setSetupData((previous) => ({
              ...previous,
              rubric: updatedRubric
            }));
            setScreen("success");
          }}
        />
      )}

      {/* Success - Complete template exploration */}
      {screen === "success" && (
        <SandboxSuccess
          templateType="Group Projects"
          onReturnToDash={() => {
          setSetupData({});
          localStorage.removeItem("sandboxSetupDraft");
          localStorage.removeItem("sandboxGroupsDraft");
          setGroups(null);
          setScreen("dashboard");
        }}
        />
      )}
    </>
  );
}
