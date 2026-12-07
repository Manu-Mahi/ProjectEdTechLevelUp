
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
  const [setupData, setSetupData] = useState({});
  const [groups, setGroups] = useState(null);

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
          onConfirm={setSetupData}
          onNext={(data) => {
            setSetupData(data);
            setScreen("groups");
          }}
        />
      )}

      {/* Groups - Create and manage groups */}
      {screen === "groups" && (
        <SandboxGroups
          groups={groups}
          onPrevious={() => setScreen("setup")}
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
            setGroups(null);
            setScreen("dashboard");
          }}
        />
      )}
    </>
  );
}
