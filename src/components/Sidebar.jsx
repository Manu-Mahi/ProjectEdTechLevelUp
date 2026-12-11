import React from 'react';
import { Link } from 'react-router-dom';
//import './index.css';
import './Sidebar.css';
import profilePic from '../assets/profile.png';

/*Sidebar component includes the different pages of the app, it allows for easy navigation between the different pages. It also highlights the active page.*/

/*Sidebar takes activeSection and onNavigate as props to help users navigate through pages and see which page is currently active */
function Sidebar({activeSection, onNavigate}) {
    return (
        <div className="sidebar">

            <div
                /*Sidebar tab for home*/
                className={`sidebar-item ${
                    activeSection === "home" ? "active" : ""
                }`}
                onClick={() => onNavigate("home")}
            >
                <Link to="/home">Home</Link>
            </div>
            
            <div
                /*Sidebar tab for lockdown*/
                className={`sidebar-item ${
                    activeSection === "lockdown" ? "active" : ""
                }`}
                onClick={() => onNavigate("lockdown")}
            >
                <Link to="/lockdown">Lock Assessments</Link>
            </div>
            
            <div
                /*Sidebar tab for adaptive assessments*/
                className={`sidebar-item ${
                    activeSection === "adaptiveAssessments" ? "active" : ""
                }`}
                onClick={() => onNavigate("adaptiveAssessments")}
            >
                <Link to="/adaptiveAssessments">Adaptive Assessments</Link>
            </div>
            
            <div
                /*Sidebar tab for sandbox*/
                className={`sidebar-item ${
                    activeSection === "sandbox" ? "active" : ""
                }`}
                onClick={() => onNavigate("sandbox")}
            >
                <Link to="/sandbox">Sandbox</Link>
            </div>

            <div 
                className={`sidebar-profile ${
                    activeSection === "profile" ? "active-profile" : "" 
                }`}
                onClick={() => onNavigate("profile")}
            >
                <img 
                    src={profilePic}
                    alt="Profile icon is a light purple circle with a dark purple silhouette of a person in the center" 
                    className="sidebar-profile-icon"
                />
                <span className="profile-text">
                    Profile
                </span>
            </div>

        </div>    
    );    
}

export default Sidebar;

