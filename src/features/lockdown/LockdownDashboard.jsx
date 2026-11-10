import './LockdownSetup';
import './LockdownDashboard.css';
import profilePic from '../../assets/profile.png';
/*Lockdown Dashboard feature allows users to look through their course exams and other assessments.*/

/*Lockdown Dashboard function uses OnSelectExam as a prop to make the selection of an exam work*/
function LockdownDashboard({onSelectExam}) {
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
                    className="course-card">
                    <h2>Course: BIO 4321.01</h2>

                    <div 
                        /*Exam button leads professors to lockdown settings to see what is locked/unlocked for students*/
                        className="exam-card">
                        <button className="exam-button"
                          onClick={() => onSelectExam("Biology Exam 1")}
                    >
                        Biology Exam 1
                        </button>
                        
                    </div>
                </div>
                <div 
                    /*Course card for Chemistry with the Chemistry Exam 1 button*/
                    className="course-card">
                    <h2>Course: CHEM 4321.01</h2>

                    <div 
                        /*Exam button leads professors to lockdown settings to see what is locked/unlocked for students*/
                        className="exam-card">
                        <button className="exam-button"
                          onClick={() => onSelectExam("Chemistry Exam 1")}
                        >
                            Chemistry Exam 1
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LockdownDashboard;