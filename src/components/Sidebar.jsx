import React from 'react';
import { Link } from 'react-router-dom';
//import './index.css';
import './Sidebar.css';

/*Sidebar component includes the different pages of the app, it allows for easy navigation between the different pages. It also highlights the active page.*/

/*Sidebar takes activeSection and onNavigate as props to help users navigate through pages and see which page is currently active */
function Sidebar({activeSection, onNavigate}) {
    return (
        <div className="sidebar">
            <div
                // Sidebar item for the home page
                className={`sidebar-item ${
                    activeSection === "home" ? "active" : ""
                }`}
                onClick={() => onNavigate("home")}
            >
                <Link to="/home">Home</Link>
            </div>
            
            // Sidebar item for the open note page
            <div
                className={`sidebar-item ${
                    activeSection === "openNote" ? "active" : ""
                }`}
                onClick={() => onNavigate("openNote")}
            >
                <Link to="/openNote">Open Note</Link>
            </div>
            
            // Sidebar item for the lockdown page
            <div
                className={`sidebar-item ${
                    activeSection === "lockdown" ? "active" : ""
                }`}
                onClick={() => onNavigate("lockdown")}
            >
                <Link to="/lockdown">Lockdown</Link>
            </div>

            // Sidebar item for the group project page
            <div
                className={`sidebar-item ${
                    activeSection === "groupProject" ? "active" : ""
                }`}
                onClick={() => onNavigate("groupProject")}
            >
                <Link to="/groupProject">Group Project</Link>
            </div>
            
            // Sidebar item for the adaptive assessments page
            <div
                className={`sidebar-item ${
                    activeSection === "adaptiveAssessments" ? "active" : ""
                }`}
                onClick={() => onNavigate("adaptiveAssessments")}
            >
                <Link to="/adaptiveAssessments">Adaptive Assessments</Link>
            </div>
            
            // Sidebar item for the sandbox page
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

