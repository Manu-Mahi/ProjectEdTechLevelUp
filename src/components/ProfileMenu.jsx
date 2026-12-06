/* ================================================
    PROFILE MENU COMPONENT
 ================================================== */
import { useNavigate } from "react-router-dom";
import "./ProfileMenu.css";

//Profile Menu component allows professors to manage their account preferences, notifications, and log out as needed. 
function ProfileMenu({ onLogOut }) {
    const navigate = useNavigate();
    return (
        <div className="profile-menu">

            <div className="profile-header">
                {/* Profile header titled account hub for familiarity with the user */}
                <h2>Account Hub</h2>
            </div>

            <div className="profile-content">

                <div className="profile-details">

                    <div className="profile-symbol">
                        👤
                    </div>
                    
                    {/* Profile detail displays key details about the professor including name, department, and email*/}
                    <h3>Professor John Doe</h3>
                    <p>Natural Sciences Department</p>
                    <p>professor.johndoe@university.edu</p>
                </div>

                {/*Settings allows professors to adjust notifications, warning alerts, ai suggestions, and saving practices*/}
                <div className="settings-section">
                    <h3>User Preferences</h3>

                    <div className="app-preference">
                        <span>Enable app notifications</span>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-switch-slider"></span>
                        </label>
                    </div>

                    <div className="app-preference">
                        <span>Display Lockdown Warnings</span>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-switch-slider"></span>
                        </label>
                    </div>

                    <div className="app-preference">
                        <span>Allow Adaptive Assessment AI suggestions</span>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-switch-slider"></span>
                        </label>
                    </div>

                    <div className="app-preference">
                        <span>Always save sandbox actions</span>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-switch-slider"></span>
                        </label>
                    </div>
                </div>

                {/*The footer section allows for easy access to the help page and log out for a quick exit*/}
                <div className="profile-footer-section">
                    <button
                        type="button"
                        className="help-button"
                        onClick={() => navigate("/help")}
                    >
                        Help Center
                    </button>

                    <button
                        type="button"
                        className="logout-button"
                        onClick={onLogOut}
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProfileMenu;