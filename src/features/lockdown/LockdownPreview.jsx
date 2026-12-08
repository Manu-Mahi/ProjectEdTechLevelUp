// LockdownPreview.jsx
// Shows which course materials will be locked/visible for Exam 1.
// Preview screen: Go Back + Publish Settings.

import { useState } from 'react';
import './LockdownPreview.css';

// Small inline icons (kept in this file so no extra files are needed)
function LockIcon() {
  return (
    <svg className="lockdown-preview__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3H9Z"
      />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg className="lockdown-preview__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 5C7 5 2.7 8.1 1 12c1.7 3.9 6 7 11 7s9.3-3.1 11-7c-1.7-3.9-6-7-11-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"
      />
    </svg>
  );
}

function LockdownPreview({ materials, onBack, onPublish }) {
    const [showPublishConfirmation, setShowPublishConfirmation] = useState(false);
  // Only the three materials this screen needs, in the order Figma shows them
  const items = (materials || []).map((material) => ({
  title: material.name,
  locked: material.locked ?? material.isLocked ?? false,
}));

  return (
    <div className="lockdown-preview">
      <h2 className="lockdown-preview__title">Preview Permissions - Exam 1</h2>

      <ul className="lockdown-preview__list">
        {items.map((item) => (
          <li
            key={item.title}
            className={
              item.locked
                ? 'lockdown-preview__item'
                : 'lockdown-preview__item lockdown-preview__item--visible'
            }
          >
            <span className="lockdown-preview__name">{item.title}</span>
            <span
              className={
                item.locked
                  ? 'lockdown-preview__status lockdown-preview__status--locked'
                  : 'lockdown-preview__status lockdown-preview__status--visible'
              }
            >
              {item.locked ? 'Locked' : 'Visible'}
              {item.locked ? <LockIcon /> : <EyeIcon />}
            </span>
          </li>
        ))}
      </ul>

      <div className="lockdown-preview__actions">
        <button type="button" className="lockdown-preview__btn" onClick={onBack}>
          Previous
        </button>

       <button
        type="button"
        className="lockdown-preview__btn lockdown-preview__btn--primary"
        onClick={() => setShowPublishConfirmation(true)}
      >
        Publish Settings
      </button>
      </div>
            {showPublishConfirmation && (
        <div className="lockdown-preview__modal-overlay">
          <div className="lockdown-preview__modal">
            <h3>Publish Lockdown Settings?</h3>

            <p>
              Are you sure you want to publish these Lockdown Settings?
              Once published, they will be applied to this exam.
            </p>

            <div className="lockdown-preview__modal-actions">
              <button
                type="button"
                className="lockdown-preview__btn"
                onClick={() => setShowPublishConfirmation(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="lockdown-preview__btn lockdown-preview__btn--primary"
                onClick={() => {
                  setShowPublishConfirmation(false);
                  onPublish();
                }}
              >
                Confirm Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LockdownPreview;