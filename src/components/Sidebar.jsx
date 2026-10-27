import React from 'react';
import { Link } from 'react-router-dom';
//import './index.css';
import './Sidebar.css';

function Sidebar({activeSection, onNavigate}) {
    return (
        <div className="sidebar">
            <div
                className={`sidebar-item ${
                    activeSection === "home" ? "active" : ""
                }`}
                onClick={() => onNavigate("home")}
            >
                <Link to="/home">Home</Link>
            </div>

            <div
                className={`sidebar-item ${
                    activeSection === "openNote" ? "active" : ""
                }`}
                onClick={() => onNavigate("openNote")}
            >
                <Link to="/openNote">Open Note</Link>
            </div>

            <div
                className={`sidebar-item ${
                    activeSection === "lockdown" ? "active" : ""
                }`}
                onClick={() => onNavigate("lockdown")}
            >
                <Link to="/lockdown">Lockdown</Link>
            </div>

            <div
                className={`sidebar-item ${
                    activeSection === "groupProject" ? "active" : ""
                }`}
                onClick={() => onNavigate("groupProject")}
            >
                <Link to="/groupProject">Group Project</Link>
            </div>

            <div
                className={`sidebar-item ${
                    activeSection === "adaptiveAssessments" ? "active" : ""
                }`}
                onClick={() => onNavigate("adaptiveAssessments")}
            >
                <Link to="/adaptiveAssessments">Adaptive Assessments</Link>
            </div>

            <div
                className={`sidebar-item ${
                    activeSection === "sandbox" ? "active" : ""
                }`}
                onClick={() => onNavigate("sandbox")}
            >
                <Link to="/sandbox">Sandbox</Link>
            </div>
        </div>
    );    
}

export default Sidebar;

