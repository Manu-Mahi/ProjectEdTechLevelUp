import './LockdownSetup';
import './LockdownDashboard.css';
/*Lockdown Dashboard feature allows users to look through their course exams and other assessments.*/

//Lockdown Dashboard function uses OnSelectExam as a prop to make the selection of an exam work*/
function LockdownDashboard({onSelectExam}) {
    return (
        <div className="lockdown-dashboard">

            // Header
            <div className="page-header"> 
                <h1>Lockdown Setup</h1>  
            </div>

            // Dashboard content section has the course and the corresponding exams and assessments
            <div className="dashboard-content">
                <h2>Dashboard</h2>

                <hr />

                <div className="course-card">
                    <h2>Course: BIO 4321.01</h2>

                    <div className="exam-card">
                        <button className="exam-button"
                          onClick={() => onSelectExam("Biology Exam 1")}
                    >
                        Biology Exam 1
                        </button>
                        
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LockdownDashboard;