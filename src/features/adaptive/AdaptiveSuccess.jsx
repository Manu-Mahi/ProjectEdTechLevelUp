//AdaptiveSuccess.jsx

import './AdaptiveSuccess.css';

function AdaptiveSuccess({
  course = 'BIO 4321.01',
  examName = 'Biology Exam 1',
  onReturn,
}) {
  return (
    //wrapper
    <div className="adaptive-success-page">
      <div className="adaptive-success">
        <div className="adaptive-success-check" aria-hidden="true">
          ✓
        </div>

        <h1 className="adaptive-success-title">Adaptive Assessment Published</h1>

        <span className="adaptive-success-course">
          {course} - {examName}
        </span>

        <p className="adaptive-success-message">
          Your adaptive question paths are now available for student assessments.
        </p>

        <button
          type="button"
          className="adaptive-success-button"
          onClick={() => onReturn && onReturn()}
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
}

export default AdaptiveSuccess;