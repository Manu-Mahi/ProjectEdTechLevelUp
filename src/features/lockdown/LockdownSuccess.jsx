//import necessary libraries
//import react from "react";
import './lockdownSuccess.css';

//temp reading class so my code works, will be replaced
function Reading (label, locked) {
    this.label = label;
    this.locked = locked;
};

//lockdown success page
function LockdownSuccess({
    materials = [
        new Reading("Reading 1", true),
        new Reading("Reading 2", false),
        new Reading("Lecture 1", true)
    ],
    courseName = "BIO 4321.01",
    assignmentName = "Exam 1",
    dueDate = new Date("October 16, 2026 23:59:59"),
    onBack,
    onFinish
})
    // ^^ default values, can be overridden by parent component
    {
        //healper functions to format data for display
        const writtenDate = (dueDate.getMonth() + 1) + "/" + dueDate.getDate() + " " + dueDate.getHours() + ":" + dueDate.getMinutes();
        const getMaterialName = (material) => material.name ?? material.title ?? material.label ?? material.id ?? "Unknown Material";
        const isMaterialLocked = (material) => material.locked ?? material.isLocked ?? false;
        
        return(
            //main content of the page
            <main className="lockdown-success">
                <header className="lockdown-success_header">
                    <h1>Lockdown Setup</h1>
                </header>

                <section className="lockdown-success_content">
                    <div className = "lockdown-success_createdAssignment">
                        <h2>{courseName} - {assignmentName}</h2>
                        <aside><h2>Due {writtenDate}</h2></aside>
                    </div>
                    <h2>Export Successful!</h2>
                    <p>{courseName} - {assignmentName} is now live for student view.</p>
                    <section className="lockdown-success_permissions">
                        <h2>{assignmentName} Permissions Submitted</h2>
                        <div>
                            <p>{assignmentName} Permissions</p>
                            {materials.map((material) => (
                                <div>
                                    <p>{getMaterialName(material)}</p>
                                    <button
                                        type="button"
                                        className={isMaterialLocked(material) ? "lockdown-success_lockedMat" : "lockdown-success_unlockedMat"}
                                        onClick={() => alert(`${getMaterialName(material)} is currently ${isMaterialLocked(material) ? "locked" : "unlocked"}. Please return to the Lockdown Setup page to change this setting.`)}
                                    >
                                        {isMaterialLocked(material) ? "Locked" : "Unlocked"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>
                </section>
                <footer className="lockdown-success_footer">
                    <button
                        type="button"
                        onClick={onBack}
                    >
                        Return to Lockdown Setup
                    </button>
                    <button
                        type = "button"
                        className = "lockdown-success_finish"
                        onClick={onFinish}
                    >
                        Finish
                    </button>
                </footer>
            </main>
        );
    }

//export the component for use in other files
export default LockdownSuccess;