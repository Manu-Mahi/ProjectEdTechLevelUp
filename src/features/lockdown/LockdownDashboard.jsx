import './LockdownSetup';
import './LockdownDashboard.css';
import profilePic from '../../assets/profile.png';
/*Lockdown Dashboard feature allows users to look through their course exams and other assessments.*/

/*Lockdown Dashboard function uses OnSelectExam as a prop to make the selection of an exam work*/
function LockdownDashboard({ onSelectExam }) {
        /*this message appears for the tool tip texts consistently for all exams*/
        const tooltipText = "Adjust student access to lectures and materials during assessments.";
    return (
        <div className="lockdown-dashboard">

            <div
                /*Header for Lockdown page*/
                className="page-header"> 
                <h1>Lockdown Setup</h1>  
                <img src={profilePic} alt="Profile Icon" className="profile-icon" />
            </div>

            <div 
                /*Content of Lockdown page with the course cards and associated exams*/
                className="dashboard-content">
                <h2>Dashboard</h2>
                <p>Adjust lock settings to control student access to materials during online exams.</p>

                <hr />

                <div
                    /*Course card for Biology with the Biology Exam 1 button*/
                    className="assessment-card"
                >
                    <div 
                        /*assessment header has the course name and status of progress */
                        className="assessment-header">
                        <h2>Course: BIO 4321.01</h2>
                        <span className="user-status">Status: Needs Review</span>
                    </div>

                    <h4 className="assessment-name">Biology Exam 1</h4>

                    <div
                        /*Exam button leads professors to lockdown settings to see what is locked/unlocked for students*/
                        className="assessment-content"
                    >
                        <button
                            type="button"
                            className="exam-button"
                           onClick={() => onSelectExam("Biology Exam 1", "BIO 4321.01")}
                        >
                            Lock Assessment
                        </button>

                        <div 
                            /*tooltip has aria accessibility and this provides explanation to user*/
                            className="assessment-info-section">
                            <button
                                type="button"
                                aria-label="Explains how locking works"
                                aria-describedby="bio-lockdown-tooltip"
                            >
                                <span aria-hidden="true">ⓘ</span>
                            </button>

                            <p id="bio-lockdown-tooltip" role="tooltip">
                                {tooltipText}
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    /*Course card for Chemistry with the Chemistry Exam 1 button*/
                    className="assessment-card"
                >
                    <div className="assessment-header">
                        <h2>Course: CHEM 4321.01</h2>
                        <span className="user-status">Status: Needs Review</span>
                    </div>

                    <h4 className="assessment-name">Chemistry Exam 1</h4>

                    <div
                        /*Exam button leads professors to lockdown settings to see what is locked/unlocked for students*/
                        className="assessment-content"
                    >
                        <button
                            type="button"
                            className="exam-button"
                           onClick={() => onSelectExam("Chemistry Exam 1", "CHEM 4321.01")}
                        >
                            Lock Assessment
                        </button>

                        <div className="assessment-info-section">
                            <button
                                type="button"
                                aria-label="Explains how locking works"
                                aria-describedby="chem-lockdown-tooltip"
                            >
                                <span aria-hidden="true">ⓘ</span>
                            </button>

                            <p id="chem-lockdown-tooltip" role="tooltip">
                                {tooltipText}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LockdownDashboard;