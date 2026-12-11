import { useState, useRef } from "react";
import "./QuestionEditor.css";

const difficulties = ["Easy", "Medium", "Difficult"];

const startingQuestions = {
  "BIO 4321.01": [
    {
      id: 1,
      difficulty: "Easy",
      question:
        "Which neurotransmitter is primarily responsible for memory formation?",
      source: "Lecture 1",
      options: ["Acetylcholine", "Dopamine", "Serotonin", "GABA"],
      correctAnswer: "Acetylcholine",
      explanation: "",
    },
    {
      id: 2,
      difficulty: "Easy",
      question: "What is the main function of the hippocampus?",
      source: "Reading 1",
      options: ["Memory formation", "Motor control", "Vision", "Hearing"],
      correctAnswer: "Memory formation",
      explanation: "",
    },
    {
      id: 3,
      difficulty: "Medium",
      question: "How does dopamine influence reward-based learning?",
      source: "Lecture 2",
      options: ["Reward prediction", "Muscle movement", "Vision", "Sleep"],
      correctAnswer: "Reward prediction",
      explanation: "",
    },
    {
      id: 4,
      difficulty: "Difficult",
      question:
        "Explain how neural plasticity contributes to long-term memory retention.",
      source: "Reading 2",
      options: ["Neural connections change with experience"],
      correctAnswer: "Neural connections change with experience",
      explanation: "",
    },
  ],
  "CHEM 4321.01": [],
};

const startingPoints = {
  "BIO 4321.01": { Easy: 2, Medium: 4, Difficult: 6 },
  "CHEM 4321.01": { Easy: 2, Medium: 4, Difficult: 6 },
};

const emptyQuestion = {
  question: "",
  source: "",
  options: ["", "", "", ""],
  correctAnswer: "",
  explanation: "",
};

// Turn a saved question into the values shown in the question form.
const questionToForm = (question) => ({
  question: question.question,
  source: question.source,
  // Older questions can have fewer than four choices, so pad with blanks.
  options: [
    ...question.options,
    ...Array(Math.max(0, 4 - question.options.length)).fill(""),
  ],
  correctAnswer: question.correctAnswer,
  explanation: question.explanation || "",
});

// Check the question form and return an error message for each problem.
const validateForm = (data) => {
  const found = {};
  const filled = data.options.filter((option) => option.trim());

  // Requiring at least 3 words to prevent incomplete question entries.
  const wordCount = data.question.trim().split(/\s+/).filter(Boolean).length;

  if (!data.question.trim()) {
    found.question = "Enter the question text.";
  } else if (wordCount < 3) {
    found.question = "Question must contain at least 3 words.";
  }

  if (filled.length < data.options.length) {
    found.options = "Fill in all four answer choices.";
    found.blankOptions = data.options
      .map((option, index) => (option.trim() ? -1 : index))
      .filter((index) => index !== -1);
  } else {
    const unique = new Set(filled.map((option) => option.trim().toLowerCase()));
    if (unique.size !== filled.length) {
      found.options = "Each answer choice must be different.";
    }
  }

  if (!data.correctAnswer || !filled.includes(data.correctAnswer)) {
    found.correctAnswer =
      filled.length < data.options.length
        ? "Fill in the answer choices, then pick the correct one."
        : "Choose the correct answer.";
  }

  return found;
};

function QuestionEditor({
  onSaveDraft,
  onPreview,
  onPrevious,
  draftSaved = false,
  initialQuestions,
  initialPoints,
  openEditId,
  initialCourse = "BIO 4321.01",
  dueDate = "10/16",
}) {
  const [selectedCourse, setSelectedCourse] = useState(initialCourse);

  // The questions the editor starts with (saved ones replace the samples).
  const startingState = { ...startingQuestions, ...(initialQuestions || {}) };

  // If the preview asked to edit a question, find it so its form opens first.
  const questionToOpen =
    openEditId != null
      ? (startingState[initialCourse] || []).find((q) => q.id === openEditId)
      : undefined;

  const [questions, setQuestions] = useState(() => startingState);

  // Start from the saved points so they do not reset after the preview.
  const [points, setPoints] = useState(() => ({
    ...startingPoints,
    ...(initialPoints || {}),
  }));

  const [showAddOptions, setShowAddOptions] = useState(false);
  const [showQuestionEditor, setShowQuestionEditor] = useState(
    Boolean(questionToOpen),
  );
  const [showUpload, setShowUpload] = useState(false);

  const [selectedDifficulty, setSelectedDifficulty] = useState(
    questionToOpen ? questionToOpen.difficulty : "Easy",
  );
  const [editingId, setEditingId] = useState(
    questionToOpen ? questionToOpen.id : null,
  );

  const [formData, setFormData] = useState(
    questionToOpen ? questionToForm(questionToOpen) : emptyQuestion,
  );
  const [selectedFile, setSelectedFile] = useState(null);
  const [saveMessage, setSaveMessage] = useState("");
  const [isDraftSaved, setIsDraftSaved] = useState(draftSaved);

  // Which add-question choice is picked ("manual" or "upload").
  const [addChoice, setAddChoice] = useState(null);
  // Confirmation shown under a points box after it is saved.
  const [pointsSaved, setPointsSaved] = useState({});
  const pointsTimers = useRef({});
  // Error messages shown in the question form.
  const [errors, setErrors] = useState({});
  // The question waiting for delete confirmation.
  const [deleteTarget, setDeleteTarget] = useState(null);

  const courseQuestions = questions[selectedCourse] || [];

  // Open the add-question choices for the selected difficulty.
  const handleAddClick = (difficulty) => {
    setSelectedDifficulty(difficulty);
    setAddChoice(null);
    setShowAddOptions(true);
  };

  // Open a blank manual question form.
  const handleManualEntry = () => {
    setFormData(emptyQuestion);
    setEditingId(null);
    setErrors({});
    setShowAddOptions(false);
    setShowQuestionEditor(true);
  };

  // Close the add-question choices and clear the selection.
  const closeAddOptions = () => {
    setShowAddOptions(false);
    setAddChoice(null);
  };

  // Close the question form and clear its error messages.
  const closeQuestionEditor = () => {
    setShowQuestionEditor(false);
    setErrors({});
  };

  // Continue with whichever choice was picked.
  const handleContinueAdd = () => {
    if (addChoice === "manual") {
      handleManualEntry();
    }

    if (addChoice === "upload") {
      setShowAddOptions(false);
      setShowUpload(true);
    }
  };

  // Open an existing question for editing.
  const handleEdit = (question) => {
    setFormData(questionToForm(question));

    setSelectedDifficulty(question.difficulty);
    setEditingId(question.id);
    setErrors({});
    setShowQuestionEditor(true);
  };

  // Update the question form.
  const handleFormChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  // Update an individual answer choice.
  const handleOptionChange = (index, value) => {
    setFormData((previous) => {
      const updatedOptions = [...previous.options];

      // If this was the correct answer, keep the correct answer in sync.
      const wasCorrect =
        previous.correctAnswer !== "" &&
        previous.correctAnswer === previous.options[index];

      updatedOptions[index] = value;

      return {
        ...previous,
        options: updatedOptions,
        correctAnswer: wasCorrect ? value : previous.correctAnswer,
      };
    });
    setErrors((previous) => ({
      ...previous,
      options: undefined,
      blankOptions: undefined,
      correctAnswer: undefined,
    }));
  };

  // Save a new question or update an existing one.
  const handleSaveQuestion = (event) => {
    event.preventDefault();

    const found = validateForm(formData);

    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      return;
    }

    setErrors({});

    const newQuestion = {
      ...formData,
      id: editingId ?? Date.now(),
      difficulty: selectedDifficulty,
    };

    setQuestions((previous) => {
      const currentQuestions = previous[selectedCourse] || [];

      const updatedQuestions = editingId
        ? currentQuestions.map((question) =>
            question.id === editingId ? newQuestion : question,
          )
        : [...currentQuestions, newQuestion];

      return {
        ...previous,
        [selectedCourse]: updatedQuestions,
      };
    });

    setShowQuestionEditor(false);
    setEditingId(null);
    setFormData(emptyQuestion);
  };

  // Ask before deleting a question.
  const requestDelete = (question) => {
    setDeleteTarget(question);
  };

  // Delete the question once the user confirms.
  const handleDelete = () => {
    if (!deleteTarget) return;

    const id = deleteTarget.id;

    setQuestions((previous) => ({
      ...previous,
      [selectedCourse]: previous[selectedCourse].filter(
        (question) => question.id !== id,
      ),
    }));

    setDeleteTarget(null);
  };

  // Change the points assigned to a difficulty level.
  const handlePointsChange = (difficulty, value) => {
    setPoints((previous) => ({
      ...previous,
      [selectedCourse]: {
        ...previous[selectedCourse],
        [difficulty]: value === "" ? "" : Math.max(0, Number(value)),
      },
    }));
  };

  // Confirm the point value under its box once the user leaves it.
  const handlePointsBlur = (difficulty) => {
    let value = points[selectedCourse][difficulty];

    if (value === "") {
      value = startingPoints[selectedCourse][difficulty];
      handlePointsChange(difficulty, value);
    }

    // The id makes the message restart its fade animation each time.
    setPointsSaved((previous) => ({
      ...previous,
      [difficulty]: { value, id: Date.now() },
    }));
    clearTimeout(pointsTimers.current[difficulty]);
    pointsTimers.current[difficulty] = setTimeout(() => {
      setPointsSaved((previous) => ({ ...previous, [difficulty]: null }));
    }, 4500);
  };

  //save current draft
  const handleSaveDraft = () => {
    const draft = {
      course: selectedCourse,
      questions,
      points,
    };

    if (onSaveDraft) {
      onSaveDraft(draft);
    }
    setIsDraftSaved(true);
    setSaveMessage("Draft saved successfully!");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  //select a file for the upload flow.
  const handleFileUpload = (event) => {
    setSelectedFile(event.target.files?.[0] || null);
  };

  const getQuestionsByDifficulty = (difficulty) => {
    return courseQuestions.filter(
      (question) => question.difficulty === difficulty,
    );
  };

  return (
    <div className="question-editor">
      {/* Page heading */}
      <div className="qe-header">
        <div className="qe-heading">
          <div className="qe-heading-icon">🧠</div>

          <div>
            <div className="qe-title-row">
              <h1>Adaptive Learning</h1>

              {isDraftSaved && <span className="qe-draft-status">Draft</span>}

              <div className="qe-tooltip-wrapper">
                <button
                  type="button"
                  className="qe-info-icon"
                  aria-label="About Adaptive Learning"
                >
                  i
                </button>

                <div className="qe-tooltip">
                  Assign questions by difficulty, specify point values, and
                  define source material.
                </div>
              </div>
            </div>

            <p>
              Create and organize questions by difficulty for adaptive
              assessments.
            </p>
          </div>
        </div>

        <div className="qe-header-actions">
          <button
            type="button"
            className="qe-save-draft-button"
            onClick={handleSaveDraft}
          >
            Save Draft
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="qe-toast" role="status" aria-live="polite">
          <span className="qe-toast-icon">
            <span>✓</span>
          </span>

          <div className="qe-toast-content">
            <strong>Draft saved successfully!</strong>
            <small>Your changes have been saved.</small>
          </div>

          <button
            type="button"
            className="qe-toast-close"
            aria-label="Close notification"
            onClick={() => setSaveMessage(false)}
          >
            ×
          </button>
        </div>
      )}

      {/* Course selection */}
      <div className="qe-course-row">
        <select
          className="qe-course-select"
          value={selectedCourse}
          onChange={(event) => setSelectedCourse(event.target.value)}
        >
          <option value="BIO 4321.01">BIO 4321.01</option>
          <option value="CHEM 4321.01">CHEM 4321.01</option>
        </select>
      </div>

      {/* Exam title and due date */}
      <div className="qe-exam-heading">
        <h2>Exam 1</h2>
        <span className="qe-due-date">Due {dueDate}</span>
      </div>

      {/* Difficulty columns */}
      <div className="qe-columns">
        {difficulties.map((difficulty) => (
          <section
            className={`qe-column qe-${difficulty.toLowerCase()}`}
            key={difficulty}
          >
            <div className="qe-difficulty-heading">
              <span className="qe-difficulty-label">{difficulty}</span>

              <div className="qe-points-row">
                <label htmlFor={`points-${difficulty}`}>
                  Points per question
                </label>

                <input
                  id={`points-${difficulty}`}
                  type="number"
                  min="0"
                  value={points[selectedCourse][difficulty]}
                  onChange={(event) =>
                    handlePointsChange(difficulty, event.target.value)
                  }
                  onBlur={() => handlePointsBlur(difficulty)}
                  aria-label={`${difficulty} points per question`}
                />
              </div>

              {/* Saved confirmation (space is always reserved so nothing jumps) */}
              <p className="qe-points-status" role="status" aria-live="polite">
                {pointsSaved[difficulty] && (
                  <span
                    key={pointsSaved[difficulty].id}
                    className="qe-points-status-pill"
                  >
                    ✓ Points updated to {pointsSaved[difficulty].value}
                  </span>
                )}
              </p>
            </div>

            {/* Questions for this difficulty */}
            <div className="qe-question-list">
              {getQuestionsByDifficulty(difficulty).map((question) => (
                <article className="qe-question-card" key={question.id}>
                  <div className="qe-card-top">
                    <span className="qe-source-label">
                      {question.source || "No source"}
                    </span>

                    <div className="qe-card-actions">
                      <button
                        type="button"
                        className="qe-icon-button"
                        onClick={() => handleEdit(question)}
                        data-tooltip="Edit question"
                        aria-label="Edit question"
                      >
                        ✎
                      </button>

                      <button
                        type="button"
                        className="qe-icon-button"
                        onClick={() => requestDelete(question)}
                        data-tooltip="Delete question"
                        aria-label="Delete question"
                      >
                        🗑
                      </button>
                    </div>
                  </div>

                  <p className="qe-question-text">{question.question}</p>
                </article>
              ))}
            </div>

            {/* Add question button stays below the cards */}
            <button
              type="button"
              className="qe-add-button"
              onClick={() => handleAddClick(difficulty)}
            >
              <span>+</span> Add Question
            </button>
          </section>
        ))}
      </div>

      {/* Bottom navigation */}
      <div className="qe-bottom-actions">
        <button type="button" className="qe-back-button" onClick={onPrevious}>
          Previous
        </button>

        <button
          type="button"
          className="qe-preview-button"
          onClick={() =>
            onPreview({
              course: selectedCourse,
              questions,
              points,
            })
          }
        >
          Preview Before Publishing →
        </button>
      </div>
      {/* Choose manual entry or upload */}
      {showAddOptions && (
        <div className="qe-modal-overlay" onClick={closeAddOptions}>
          <div
            className="qe-modal qe-options-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="qe-modal-close"
              onClick={closeAddOptions}
              aria-label="Close"
            >
              ×
            </button>

            <h2>How would you like to add a question?</h2>

            <div className="qe-choice-grid">
              <button
                type="button"
                className={`qe-choice-card${
                  addChoice === "manual" ? " qe-choice-card--selected" : ""
                }`}
                aria-pressed={addChoice === "manual"}
                onClick={() => setAddChoice("manual")}
              >
                <span className="qe-choice-icon">✎</span>
                <span>
                  <strong>Type manually</strong>
                  <small>Write your own question.</small>
                </span>
              </button>

              <button
                type="button"
                className={`qe-choice-card${
                  addChoice === "upload" ? " qe-choice-card--selected" : ""
                }`}
                aria-pressed={addChoice === "upload"}
                onClick={() => setAddChoice("upload")}
              >
                <span className="qe-choice-icon">↑</span>
                <span>
                  <strong>Upload existing questions</strong>
                  <small>Import questions from a file.</small>
                </span>
              </button>
            </div>

            <div className="qe-modal-footer">
              <button
                type="button"
                className="qe-back-button"
                onClick={closeAddOptions}
              >
                Cancel
              </button>

              <button
                type="button"
                className="qe-primary-button"
                disabled={!addChoice}
                onClick={handleContinueAdd}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual question editor */}
      {showQuestionEditor && (
        <div className="qe-modal-overlay" onClick={closeQuestionEditor}>
          <form
            className="qe-modal qe-editor-modal"
            onSubmit={handleSaveQuestion}
            onClick={(event) => event.stopPropagation()}
            noValidate
          >
            <button
              type="button"
              className="qe-modal-close"
              onClick={closeQuestionEditor}
              aria-label="Close"
            >
              ×
            </button>

            <h2>{editingId ? "Edit Question" : "Create Question"}</h2>

            <p className="qe-modal-description">
              Add the question details below. Fields marked with * are required.
            </p>

            <label htmlFor="qe-question">
              Question{" "}
              <span className="qe-required" aria-hidden="true">
                *
              </span>
            </label>
            <textarea
              id="qe-question"
              className={errors.question ? "qe-field--error" : ""}
              value={formData.question}
              onChange={(event) =>
                handleFormChange("question", event.target.value)
              }
              placeholder="Enter your question..."
              aria-invalid={Boolean(errors.question)}
              aria-describedby={
                errors.question ? "qe-question-error" : undefined
              }
            />
            {errors.question && (
              <p id="qe-question-error" className="qe-field-error" role="alert">
                {errors.question}
              </p>
            )}

            <label>
              Answer choices (all four){" "}
              <span className="qe-required" aria-hidden="true">
                *
              </span>
            </label>

            {formData.options.map((option, index) => (
              <input
                key={index}
                type="text"
                className={
                  errors.blankOptions
                    ? errors.blankOptions.includes(index)
                      ? "qe-field--error"
                      : ""
                    : errors.options
                      ? "qe-field--error"
                      : ""
                }
                value={option}
                onChange={(event) =>
                  handleOptionChange(index, event.target.value)
                }
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                aria-invalid={Boolean(errors.options)}
                aria-describedby={
                  errors.options ? "qe-options-error" : undefined
                }
              />
            ))}
            {errors.options && (
              <p id="qe-options-error" className="qe-field-error" role="alert">
                {errors.options}
              </p>
            )}

            <label htmlFor="qe-correct-answer">
              Correct answer{" "}
              <span className="qe-required" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id="qe-correct-answer"
              className={errors.correctAnswer ? "qe-field--error" : ""}
              value={formData.correctAnswer}
              onChange={(event) =>
                handleFormChange("correctAnswer", event.target.value)
              }
              aria-invalid={Boolean(errors.correctAnswer)}
              aria-describedby={
                errors.correctAnswer ? "qe-correct-error" : undefined
              }
            >
              <option value="">Select correct answer</option>
              {formData.options
                .filter((option) => option.trim())
                .map((option, index) => (
                  <option value={option} key={index}>
                    {option}
                  </option>
                ))}
            </select>
            {errors.correctAnswer && (
              <p id="qe-correct-error" className="qe-field-error" role="alert">
                {errors.correctAnswer}
              </p>
            )}

            <label htmlFor="qe-source">Source label</label>
            <input
              id="qe-source"
              type="text"
              value={formData.source}
              onChange={(event) =>
                handleFormChange("source", event.target.value)
              }
              placeholder="Example: Lecture 1 or Reading 2"
            />

            <label htmlFor="qe-explanation">Explanation (optional)</label>
            <textarea
              id="qe-explanation"
              value={formData.explanation}
              onChange={(event) =>
                handleFormChange("explanation", event.target.value)
              }
              placeholder="Explain why this answer is correct..."
            />

            <div className="qe-modal-footer">
              <button
                type="button"
                className="qe-back-button"
                onClick={closeQuestionEditor}
              >
                Cancel
              </button>

              <button type="submit" className="qe-primary-button">
                Save Question
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Confirm before deleting a question */}
      {deleteTarget && (
        <div className="qe-modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div
            className="qe-modal qe-delete-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="qe-delete-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="qe-delete-title">Confirm Deletion</h2>

            <p className="qe-modal-description">
              Are you sure you want to delete this question?
            </p>

            <p className="qe-delete-question">{deleteTarget.question}</p>

            <div className="qe-modal-footer">
              <button
                type="button"
                className="qe-delete-cancel-button"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="qe-delete-confirm-button"
                onClick={handleDelete}
              >
                I want to delete this question
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload existing questions */}
      {showUpload && (
        <div className="qe-modal-overlay" onClick={() => setShowUpload(false)}>
          <div
            className="qe-modal qe-upload-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="qe-modal-close"
              onClick={() => setShowUpload(false)}
              aria-label="Close"
            >
              ×
            </button>

            <h2>Upload Existing Questions</h2>

            <p className="qe-modal-description">
              Select a question file to import.
            </p>

            <label className="qe-file-picker">
              <span>↑</span>
              <strong>Choose a file</strong>
              <small>PDF, DOC, DOCX, or TXT</small>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileUpload}
              />
            </label>

            {selectedFile && (
              <p className="qe-selected-file">Selected: {selectedFile.name}</p>
            )}

            <div className="qe-modal-footer">
              <button
                type="button"
                className="qe-back-button"
                onClick={() => setShowUpload(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="qe-primary-button"
                disabled={!selectedFile}
                onClick={() => {
                  alert(
                    "The file is selected. Question extraction and importing will need to be connected.",
                  );
                  setShowUpload(false);
                  setSelectedFile(null);
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionEditor;
