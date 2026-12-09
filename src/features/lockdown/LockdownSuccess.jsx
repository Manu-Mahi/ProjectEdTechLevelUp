//Adding imports
import "./LockdownSuccess.css";

//lockdown success page
function LockdownSuccess({
  courseName = "BIO 4321.01",
  assignmentName = "Exam 1",
  onFinish,
}) {
  return (
    //main content of the page
    <main className="lockdown-success">
      <section className="lockdown-success_content">

        {/* Green success checkmark */}
        <div className="lockdown-success_check" aria-hidden="true">
          ✓
        </div>

        {/* Success heading */}
        <h1 className="lockdown-success_title">
          Lockdown Settings Published
        </h1>

        {/* Course and exam information */}
        <span className="lockdown-success_createdAssignment">
          {courseName} - {assignmentName}
        </span>

        {/* Confirmation message */}
        <p className="lockdown-success_message">
          Your exam material permissions have been successfully published.
        </p>

        {/* Return to Dashboard */}
        <button
          type="button"
          className="lockdown-success_finish"
          onClick={onFinish}
        >
          Return to Dashboard
        </button>

      </section>
    </main>
  );
}

//exporting component for use in other files
export default LockdownSuccess;
