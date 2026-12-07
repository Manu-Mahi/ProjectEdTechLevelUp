/* ================================================
    PROFILE MENU COMPONENT
 ================================================== */
import { useNavigate } from "react-router-dom";
import "./ProfileMenu.css";

//Profile Menu component lets professors view their account details, keyboard shortcuts, and access the help center.
function ProfileMenu() {
    const navigate = useNavigate();

    return (
        <div className="profile-menu">

            <div className="profile-header">
                {/* Profile header */}
                <h2>Profile & Resources</h2>
            </div>

            <div className="profile-content">

                <div className="profile-details">

                    <div className="profile-symbol">
                        👤
                    </div>

                    {/* Profile detail displays main details about professor including name, department, and email */}
                    <div className="profile-info">
                        <h3>Professor John Doe</h3>
                        <p>Natural Sciences Department</p>
                        <p>professor.johndoe@university.edu</p>
                    </div>
                </div>

                <div className="profile-sections">

                    {/* Keyboard shortcuts allow professors to quickly navigate between app features */}
                    <div className="settings-section">
                        <h3>Keyboard Shortcuts</h3>

                        <p className="shortcut-description">
                            Quickly navigate between features using your keyboard
                        </p>

                        <div className="app-preference">
                            <span>Lock Assessments</span>
                            <kbd>Alt + L</kbd>
                        </div>

                        <div className="app-preference">
                            <span>Adaptive Assessments</span>
                            <kbd>Alt + A</kbd>
                        </div>

                        <div className="app-preference">
                            <span>Sandbox</span>
                            <kbd>Alt + B</kbd>
                        </div>

                        <div className="app-preference">
                            <span>Profile & Resources</span>
                            <kbd>Alt + P</kbd>
                        </div>

                        <div className="app-preference">
                            <span>Help Center</span>
                            <kbd>Alt + H</kbd>
                        </div>
                    </div>

                    {/* Help and resources section gives access to feature guides and FAQs */}
                    <div className="settings-section resources-section">
                        <h3>Help</h3>

                        <p className="shortcut-description">
                            Get guidance on using EdTech Level Up
                        </p>

                        <div className="resource-item">
                            <span aria-hidden="true">📖</span>
                            <div>
                                <h4>Feature Guides</h4>
                                <p>
                                    Step by step instructions for using each feature
                                </p>
                            </div>
                        </div>

                        <div className="resource-item">
                            <span aria-hidden="true">ⓘ</span>
                            <div>
                                <h4>Frequently Asked Questions</h4>
                                <p>
                                    Get answers about common questions over this platform
                                </p>
                            </div>
                        </div>

                        {/* The footer section lets easy access to help page */}
                        <div className="profile-footer-section">
                            <button
                                type="button"
                                className="help-button"
                                onClick={() => navigate("/help")}
                            >
                                Open Help Center →
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ProfileMenu;
