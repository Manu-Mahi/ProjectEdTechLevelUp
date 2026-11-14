import "./AdaptiveDashboard.css";

/* =========================================
   ADAPTIVE DASHBOARD - STARTING PAGE JSX 
========================================= */

/* The landing page for adaptive assessments feature includes the header, paragraphs, assessment cards, button, and accessibility features.*/

/* this function is for the dashboard and helps format the text, cards, button, and tooltip*/
function AdaptiveDashboard({ onSelectExam }) {
    // This helps keep the message consistent for all exams
    const tooltipText = "Adaptive assessments change question order based on performance.";

    return (
        <div className="adaptive-dashboard">
            {/* Header section has the title of the page */}
            <div className="page-header">
                <h1>Adaptive Setup</h1>
            </div>
            <div className="dashboard-content">
                {/* Dashboard content explains and displays the assessments that are available for adding adaptive questions */}
                <h2>Adaptive Assessments Dashboard</h2>
                <p>Create question paths/sequences that adapt to provide different assessment sequences based on student performance.</p>

                <hr />
                {/* Assessment cards separate each course and include exams available for adding adaptive questions*/}
                <div className="assessment-card">
                    {/* Assessment headers show the progress status and title of course*/}
                    <div className="assessment-header">
                        <h2>BIO 4321.01</h2>
                        <span className="user-status">
                            Status: Not Started
                        </span>
                    </div>

                    <h4 className="assessment-name">Biology Exam 1</h4>

                    {/* Allows for button to be functional and take the user to the right exam's questions*/}
                    <div className="assessment-content">
                        <button
                            type="button"
                            className="create-assessment-button"
                            onClick={() => onSelectExam("Biology Exam 1")}
                        >
                            Create Assessment
                        </button>
                        {/* Biology informational tooltip and accessibility */}
                        <div className="assessment-info-section">
                            <button
                                type="button"
                                aria-label="Explains adaptive questions"
                                aria-describedby="bio-info-tooltip"
                            >
                                <span aria-hidden="true">ⓘ</span>
                            </button>

                            <p id="bio-info-tooltip" role="tooltip">
                                {tooltipText}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Assessment cards separate each course and include exams available for adding adaptive questions*/}
                <div className="assessment-card">
                    {/* Assessment headers show the progress status and title of course*/}
                    <div className="assessment-header">
                        <h2>CHEM 4321.01</h2>
                        <span className="user-status">
                            Status: Not Started
                        </span>
                    </div>
                    
                    <h4 className="assessment-name">Chemistry Exam 1</h4>

                    {/* Allows for button to be functional and take the user to the right exam's questions*/}
                    <div className="assessment-content">
                        <button
                            type="button"
                            className="create-assessment-button"
                            onClick={() => onSelectExam("Chemistry Exam 1")}
                        >
                            Create Assessment
                        </button>

                        {/* Chemistry informational tooltip and accessibility */}
                        <div className="assessment-info-section">
                            <button
                                type="button"
                                aria-label="Explains adaptive questions"
                                aria-describedby="chem-info-tooltip"
                            >
                                <span aria-hidden="true">ⓘ</span>
                            </button>

                            <p id="chem-info-tooltip" role="tooltip">
                                {tooltipText}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdaptiveDashboard;
