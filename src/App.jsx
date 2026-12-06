
// Adding imports
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import LockdownFlow from "./features/lockdown/LockdownFlow";
import AdaptiveFlow from "./features/adaptive/AdaptiveFlow";
import SandboxFlow from "./features/sandbox/SandboxFlow";
import HomeDashboard from "./features/home/HomeDashboard";
import ProfileMenu from "./components/ProfileMenu";
import HelpPage from "./components/HelpPage";
import "./App.css";

// Matching each router to its sidebar section
const sections = {
  "/home": "home",
  "/lockdown": "lockdown",
  "/adaptiveAssessments": "adaptiveAssessments",
  "/sandbox": "sandbox",
  "/profile": "profile",
  "/help": "help",
};

function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  
  {/*shorcut keys for each main page*/}
  useEffect(() => {
    const shortcutResponse = (event) => {
      if(event.altKey && event.key.toLowerCase() === "l") {
        navigate("/lockdown");
      }

      if(event.altKey && event.key.toLowerCase() === "a") {
        navigate("/adaptiveAssessments");
      }

      if(event.altKey && event.key.toLowerCase() === "b") {
        navigate("/sandbox");
      }

      if(event.altKey && event.key.toLowerCase() === "p") {
        navigate("/profile");
      }
          
      if(event.altKey && event.key.toLowerCase() === "h") {
        navigate("/help");
      }
    };

    window.addEventListener("keydown", shortcutResponse);

    return() => {
        window.removeEventListener("keydown", shortcutResponse);
    };
  }, [navigate]);

  return (
    <div className="app-layout">
      <Sidebar
        activeSection={sections[location.pathname] || "home"}
        onNavigate={(section) => {
          const path = Object.keys(sections).find(
            (key) => sections[key] === section
          );
          if (path) navigate(path);
        }}
      />
      
      {/*Disaplaying the selected page*/}
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<HomeDashboard />} />
          <Route path="/lockdown" element={<LockdownFlow />} />
          <Route path="/adaptiveAssessments" element={<AdaptiveFlow />} />
          <Route path="/sandbox" element={<SandboxFlow />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
          <Route path="/profile" element={<ProfileMenu onLogOut={() => alert("Logging out...")} />} />
          <Route path="/help" element={<HelpPage />} />
        </Routes>
      </div>
    </div>
  );
}

// Enabling routing for the application
export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
