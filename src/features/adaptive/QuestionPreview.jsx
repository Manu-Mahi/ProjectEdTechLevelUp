//QuestionPreview.jsx

import { useState } from 'react';
import './QuestionPreview.css';

//sample data
const SAMPLE_QUESTIONS = [
  { id: 1, text: 'What is Biology?', difficulty: 'Easy', source: 'Lecture 1', points: 2 },
  { id: 2, text: 'What is cellular respiration?', difficulty: 'Medium', source: 'Lecture 3', points: 4 },
  { id: 3, text: 'Explain genetic mutation.', difficulty: 'Hard', source: 'Reading 2', points: 6 },
];

const DEFAULT_POINTS = { Easy: 2, Medium: 4, Hard: 6 };

//three problem paths
const PATHS = [
  { name: 'High Performance Path', steps: ['Easy', 'Medium', 'Hard'] },
  { name: 'Average Performance Path', steps: ['Easy', 'Medium', 'Medium'] },
  { name: 'Support Path', steps: ['Easy', 'Easy', 'Medium'] },
];

function getPoints(q) {
  const value = Number(q.points ?? DEFAULT_POINTS[q.difficulty] ?? 0);
  return Number.isNaN(value) ? 0 : value;
}

function getProblems(q) {
  const problems = [];
  if (!(q.text || '').trim()) problems.push('Missing question');
  if (!(q.source || '').trim()) problems.push('Missing source');
  return problems;
}

function QuestionPreview({
  course = 'BIO 4321.01',
  examName = 'Biology Exam 1',
  questions,
  onBack,
  onEdit,
  onDelete,
  onSaveDraft,
  onPublish,
}) {
  //list for Delete
  const [list, setList] = useState(questions || SAMPLE_QUESTIONS);
  //question waiting for delete confirmation
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = (id) => {
    setList(list.filter((q) => q.id !== id));
    //tell the parent so the editor loses the question too
    onDelete && onDelete(id);
  };

  const totalPoints = list.reduce((sum, q) => sum + getPoints(q), 0);
  const incomplete = list.filter((q) => getProblems(q).length > 0);
  const canPublish = list.length > 0 && incomplete.length === 0;

  const handlePublish = () => {
    if (!canPublish) return;
    onPublish && onPublish(list);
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
          {list.map((q) => {
            const missingText = !(q.text || '').trim();
            const missingSource = !(q.source || '').trim();
            return (
              <div
                key={q.id}
                className={`question-preview-question${
                  getProblems(q).length > 0 ? ' question-preview-question--incomplete' : ''
                }`}
              >
                <div>
                  <p
                    className={`question-preview-question-text${
                      missingText ? ' question-preview-question-text--missing' : ''
                    }`}
                  >
                    {missingText ? 'No question text' : q.text}
                  </p>
                  <span
                    className={`question-preview-pill question-preview-pill--${q.difficulty.toLowerCase()}`}
                  >
                    {q.difficulty}
                  </span>
                  {/*previewing source of question*/}
                  {missingSource ? (
                    <span className="question-preview-source question-preview-source--missing">
                      No source
                    </span>
                  ) : (
                    <span className="question-preview-source">From: {q.source}</span>
                  )}
                  <span className="question-preview-points">{getPoints(q)} pts</span>
                </div>
                <div className="question-preview-icons">
                  <button
                    type="button"
                    className="question-preview-icon-button"
                    title="Edit question"
                    aria-label={`Edit question: ${q.text}`}
                    onClick={() => onEdit && onEdit(q)}
                  >
                    ✎
                  </button>
                  <button
                    type="button"
                    className="question-preview-icon-button question-preview-icon-button--delete"
                    title="Delete question"
                    aria-label={`Delete question: ${q.text}`}
                    onClick={() => setDeleteTarget(q)}
                  >
                    🗑
                  </button>
                </div>
              </div>
            );
          })}

          <div className="question-preview-total">
            <span>Total assessment points</span>
            <strong>{totalPoints} pts</strong>
          </div>
        </section>
      </div>

      {!canPublish && (
        <div className="question-preview-warning" role="alert">
          <strong>Fix these before you publish</strong>
          <ul>
            {list.length === 0 && <li>Add at least one question.</li>}
            {incomplete.map((q) => (
              <li key={q.id}>
                {(q.text || '').trim() || 'Untitled question'}:{' '}
                {getProblems(q).join(', ').toLowerCase()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/*action button placement right*/}
      <div className="question-preview-actions">
        <button type="button" className="question-preview-button" onClick={() => onSaveDraft && onSaveDraft(list)}>
          Save Draft
        </button>
        <button
          type="button"
          className="question-preview-button question-preview-button--primary"
          disabled={!canPublish}
          title={canPublish ? 'Publish this assessment' : 'Fix the questions listed above first'}
          onClick={handlePublish}
        >
          Publish Assessment
        </button>
      </div>

      {deleteTarget && (
        <div
          className="question-preview-dialog-overlay"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="question-preview-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="question-preview-delete-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="question-preview-delete-title" className="question-preview-dialog-heading">
              Confirm Deletion
            </h2>
            <p className="question-preview-dialog-text">
              Are you sure you want to delete this question?
            </p>
            <p className="question-preview-dialog-question">
              {(deleteTarget.text || '').trim() || 'Untitled question'}
            </p>
            <div className="question-preview-dialog-actions">
              <button
                type="button"
                className="question-preview-dialog-cancel"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="question-preview-dialog-confirm"
                onClick={() => {
                  handleDelete(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                I want to delete this question
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionPreview;