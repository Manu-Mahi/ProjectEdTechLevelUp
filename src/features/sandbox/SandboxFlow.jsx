// Adding imports
import { useState } from "react";
import SandboxDashboard from "./SandboxDashboard";
import SandboxSetup from "./SandboxSetup";
import SandboxGroups from "./SandboxGroups";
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

      {/* Temporary Rubric page */}
      {screen === "rubric" && (
        <div>
          <h2>Sandbox Rubric - Coming Soon</h2>

          <button
            type="button"
            onClick={() => setScreen("groups")}
          >
            Back to Groups
          </button>

          <button
            type="button"
            onClick={() => setScreen("success")}
          >
            Finish Exploration
          </button>
        </div>
      )}

      {/* Success page to confrim actions*/}
      {screen === "success" && (
        <SandboxSuccess
          templateType="Group Projects"
          onReturnToDash={() => setScreen("dashboard")}
        />
      )}
    </>
  );
}
