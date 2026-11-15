
// Adding imports
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import LockdownFlow from "./features/lockdown/LockdownFlow";
import AdaptiveFlow from "./features/adaptive/AdaptiveFlow";
import HomeDashboard from "./features/home/HomeDashboard";
import "./App.css";

// Matching each router to its sidebar section
const sections = {
  "/home": "home",
  "/openNote": "openNote",
  "/lockdown": "lockdown",
  "/adaptiveAssessments": "adaptiveAssessments",
  "/sandbox": "sandbox",
};

// Temporary page for features that are not connected yet
function Placeholder({ title }) {
  return <h1>{title} - Coming Soon</h1>;
}

function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();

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
          <Route path="/openNote" element={<Placeholder title="Open Note" />} />
          <Route path="/adaptiveAssessments" element={<AdaptiveFlow />} />
          <Route path="/sandbox" element={<Placeholder title="Sandbox" />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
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
