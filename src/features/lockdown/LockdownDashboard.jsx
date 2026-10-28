import './LockdownSetup';
import './LockdownDashboard.css';

function LockdownDashboard({onSelectExam}) {
    return (
        <div className="lockdown-dashboard">

            <div className="page-header"> 
                <h1>Lockdown Setup</h1>  
            </div>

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