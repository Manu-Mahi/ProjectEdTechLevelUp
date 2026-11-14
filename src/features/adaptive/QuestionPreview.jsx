//QuestionPreview.jsx

import { useState } from 'react';
import './QuestionPreview.css';

// sample data
const SAMPLE_QUESTIONS = [
  { id: 1, text: 'What is Biology?', difficulty: 'Easy', source: 'Lecture 1' },
  { id: 2, text: 'What is cellular respiration?', difficulty: 'Medium', source: 'Lecture 3' },
  { id: 3, text: 'Explain genetic mutation.', difficulty: 'Hard', source: 'Reading 2' },
];

// three problem paths
const PATHS = [
  { name: 'High Performance Path', steps: ['Easy', 'Medium', 'Hard'] },
  { name: 'Average Performance Path', steps: ['Easy', 'Medium', 'Medium'] },
  { name: 'Support Path', steps: ['Easy', 'Easy', 'Medium'] },
];

function QuestionPreview({
  course = 'BIO 4321.01',
  examName = 'Biology Exam 1',
  questions,
  onBack,
  onEdit,
  onSaveDraft,
  onPublish,
}) {
  // list for Delete
  const [list, setList] = useState(questions || SAMPLE_QUESTIONS);

  const handleDelete = (id) => {
    setList(list.filter((q) => q.id !== id));
  };

  return (
    <div className="question-preview">
      <button type="button" className="question-preview-back" onClick={onBack}>
        ← Adaptive Assessments
      </button>

      <h1 className="question-preview-title">Review Questions</h1>
      <p className="question-preview-subtitle">
        {course} - {examName}. Review your questions and see how question
        difficulty changes based on student performance before publishing.
      </p>

      <div className="question-preview-columns">
        <section className="question-preview-card">
          <h2 className="question-preview-heading">Preview Student Experience</h2>
          {PATHS.map((path) => (
            <div key={path.name} className="question-preview-path">
              <span className="question-preview-path-name">{path.name}</span>
              <span className="question-preview-steps">
                {path.steps.map((step, index) => (
                  <span key={index}>
                    <span
                      className={`question-preview-pill question-preview-pill--${step.toLowerCase()}`}
                    >
                      {step}
                    </span>
                    {index < path.steps.length - 1 && (
                      <span className="question-preview-arrow"> → </span>
                    )}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </section>

        <section className="question-preview-card">
          <h2 className="question-preview-heading">Question List</h2>
          {list.length === 0 && (
            <p className="question-preview-empty">No questions left to review.</p>
          )}
          {list.map((q) => (
            <div key={q.id} className="question-preview-question">
              <div>
                <p className="question-preview-question-text">{q.text}</p>
                <span
                  className={`question-preview-pill question-preview-pill--${q.difficulty.toLowerCase()}`}
                >
                  {q.difficulty}
                </span>
                {/*previewing source of question*/}
                <span className="question-preview-source">From: {q.source}</span>
              </div>
              <div className="question-preview-icons">
                <button
                  type="button"
                  className="question-preview-icon-button"
                  aria-label={`Edit question: ${q.text}`}
                  onClick={() => onEdit && onEdit(q)}
                >
                  ✎
                </button>
                <button
                  type="button"
                  className="question-preview-icon-button question-preview-icon-button--delete"
                  aria-label={`Delete question: ${q.text}`}
                  onClick={() => handleDelete(q.id)}
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>

      {/*action button placement right*/}
      <div className="question-preview-actions">
        <button type="button" className="question-preview-button" onClick={() => onSaveDraft && onSaveDraft(list)}>
          Save Draft
        </button>
        <button
          type="button"
          className="question-preview-button question-preview-button--primary"
          onClick={() => onPublish && onPublish(list)}
        >
          Publish Assessment
        </button>
      </div>
    </div>
  );
}

export default QuestionPreview;