
import { useState, useRef } from "react";
import "./QuestionEditor.css";


const difficulties = ["Easy", "Medium", "Difficult"];

const startingQuestions = {
  "BIO 4321.01": [
    {
      id: 1,
      difficulty: "Easy",
      question: "Which neurotransmitter is primarily responsible for memory formation?",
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
      question: "Explain how neural plasticity contributes to long-term memory retention.",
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


function QuestionEditor({
  onSaveDraft,
  onPreview,
  onBack,
  initialQuestions,
  initialPoints,
  initialCourse = "BIO 4321.01",
  dueDate = "10/16",
}) {
  const [selectedCourse, setSelectedCourse] = useState(initialCourse);

  const [questions, setQuestions] = useState(() => ({
    ...startingQuestions,
    ...(initialQuestions || {}),
  }));

  const [points, setPoints] = useState(() => ({
    ...startingPoints,
    ...(initialPoints || {}),
  }));

  const [showAddOptions, setShowAddOptions] = useState(false);
  const [showQuestionEditor, setShowQuestionEditor] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const [selectedDifficulty, setSelectedDifficulty] = useState("Easy");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState(emptyQuestion);
  const [selectedFile, setSelectedFile] = useState(null);
  const [saveMessage, setSaveMessage] = useState("");
  const [isDraftSaved, setIsDraftSaved] = useState(false);

  // Which add-question choice is picked ("manual" or "upload").
  const [addChoice, setAddChoice] = useState(null);
  // Confirmation shown under a points box after it is saved.
  const [pointsSaved, setPointsSaved] = useState({});
  const pointsTimers = useRef({});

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
    setShowAddOptions(false);
    setShowQuestionEditor(true);
  };

  // Close the add-question choices and clear the selection.
  const closeAddOptions = () => {
    setShowAddOptions(false);
    setAddChoice(null);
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
    setFormData({
      question: question.question,
      source: question.source,
      options: [...question.options],
      correctAnswer: question.correctAnswer,
      explanation: question.explanation || "",
    });

    setSelectedDifficulty(question.difficulty);
    setEditingId(question.id);
    setShowQuestionEditor(true);
  };

  // Update the question form.
  const handleFormChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Update an individual answer choice.
  const handleOptionChange = (index, value) => {
    setFormData((previous) => {
      const updatedOptions = [...previous.options];
      updatedOptions[index] = value;

      return {
        ...previous,
        options: updatedOptions,
      };
    });
  };

  // Save a new question or update an existing one.
  const handleSaveQuestion = (event) => {
    event.preventDefault();

    if (!formData.question.trim()) {
      alert("Please enter a question.");
      return;
    }

    const newQuestion = {
      ...formData,
      id: editingId ?? Date.now(),
      difficulty: selectedDifficulty,
    };

    setQuestions((previous) => {
      const currentQuestions = previous[selectedCourse] || [];

      const updatedQuestions = editingId
        ? currentQuestions.map((question) =>
            question.id === editingId ? newQuestion : question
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

  // Delete a question.
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (!confirmed) return;

    setQuestions((previous) => ({
      ...previous,
      [selectedCourse]: previous[selectedCourse].filter(
        (question) => question.id !== id
      ),
    }));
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

    setPointsSaved((previous) => ({ ...previous, [difficulty]: value }));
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
      (question) => question.difficulty === difficulty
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

              {isDraftSaved && (
                <span className="qe-draft-status">Draft</span>
              )}

              <div className="qe-tooltip-wrapper">
                <button
                  type="button"
                  className="qe-info-icon"
                  aria-label="About Adaptive Learning"
                >
                  i
                </button>

                <div className="qe-tooltip">
                  Assign questions by difficulty, specify point values, and define source material.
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
  <div
    className="qe-toast"
    role="status"
    aria-live="polite"
  >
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
              <span className="qe-difficulty-label">
                {difficulty}
              </span>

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
                {typeof pointsSaved[difficulty] === "number" && (
                  <span className="qe-points-status-pill">
                    ✓ Points updated to {pointsSaved[difficulty]}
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
                        onClick={() => handleDelete(question.id)}
                        data-tooltip="Delete question"
                        aria-label="Delete question"
                      >
                        🗑
                      </button>
                    </div>
                  </div>

                  <p className="qe-question-text">
                    {question.question}
                  </p>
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

      {/* Bottom navigation buttons */}
      <div className="qe-bottom-actions">
        <button
          type="button"
          className="qe-previous-button"
          onClick={onBack}
        >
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
        <div
          className="qe-modal-overlay"
          onClick={closeAddOptions}
        >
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
        <div
          className="qe-modal-overlay"
          onClick={() => setShowQuestionEditor(false)}
        >
          <form
            className="qe-modal qe-editor-modal"
            onSubmit={handleSaveQuestion}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="qe-modal-close"
              onClick={() => setShowQuestionEditor(false)}
              aria-label="Close"
            >
              ×
            </button>

            <h2>{editingId ? "Edit Question" : "Create Question"}</h2>

            <p className="qe-modal-description">
              Add the question details below.
            </p>

            <label htmlFor="qe-question">Question</label>
            <textarea
              id="qe-question"
              value={formData.question}
              onChange={(event) =>
                handleFormChange("question", event.target.value)
              }
              placeholder="Enter your question..."
              required
            />

            <label>Answer choices</label>

            {formData.options.map((option, index) => (
              <input
                key={index}
                type="text"
                value={option}
                onChange={(event) =>
                  handleOptionChange(index, event.target.value)
                }
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
              />
            ))}

            <label htmlFor="qe-correct-answer">Correct answer</label>
            <select
              id="qe-correct-answer"
              value={formData.correctAnswer}
              onChange={(event) =>
                handleFormChange("correctAnswer", event.target.value)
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

            <label htmlFor="qe-explanation">
              Explanation (optional)
            </label>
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
                onClick={() => setShowQuestionEditor(false)}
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

      {/* Upload existing questions */}
      {showUpload && (
        <div
          className="qe-modal-overlay"
          onClick={() => setShowUpload(false)}
        >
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
              <p className="qe-selected-file">
                Selected: {selectedFile.name}
              </p>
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
                    "The file is selected. Question extraction and importing will need to be connected."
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