
import { useState } from "react";
import "./SandboxSetup.css"; // Imports css for styling the SandboxSetup component

// To show examples of classes and groups. Default values are provided for demonstration,
const DEFAULT_CLASSES = ["BIO 4321.01", "CHEM 4321.01"];
const DEFAULT_GROUPS = [
  "Group Project 1",
  "Group Project 2",
  "Group Project 3",
];

//Tooltip provides additonal infro about specific features.
function InfoTooltip({ text }) {
  return (
    <span className="sandbox-info" tabIndex="0" aria-label={text}>
      i
      <span className="sandbox-tooltip">{text}</span>
    </span>
  );
}
//Sparkle ico for AI help button
function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5 14.6 9.4 21.5 12l-6.9 2.6L12 21.5l-2.6-6.9L2.5 12l6.9-2.6L12 2.5Z" />
      <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
    </svg>
  );
}
//Uplaod icon for uploading resources
function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 16V3m0 0L7 8m5-5 5 5M4 17v4h16v-4" />
    </svg>
  );
}
// Close icon for removing resources
function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  );
}
// Arrow icon for moving to the next page
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

// Temporary frontend demonstration.
// Replace this function with your team's AI service when it is available.
// Temporary frontend demonstration.
// This only organizes the text. Replace it with your team's real AI
// service when it is available.
function createImprovedInstructions(originalText) {
  // Removes extra spaces and fixes spacing before punctuation.
  const cleanedText = originalText
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?])/g, "$1");

  if (!cleanedText) return "";

  // Splits the text into sentences and capitalizes each one.
  const sentences = (cleanedText.match(/[^.!?]+[.!?]?/g) || [cleanedText])
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .map((sentence) => sentence.charAt(0).toUpperCase() + sentence.slice(1));

  // The first sentence becomes the overview.
  const [overview, ...tasks] = sentences;

  const sections = [`Overview:\n${overview}`];

  // The remaining sentences become a numbered list of steps.
  if (tasks.length > 0) {
    const steps = tasks
      .map((task, index) => `${index + 1}. ${task}`)
      .join("\n");
    sections.push(`What your group should do:\n${steps}`);
  }

  // General expectations added to every suggestion.
  sections.push(
    "Expectations:\n- Share responsibilities fairly among group members.\n- Communicate regularly and keep track of your progress.\n- Submit your final work by the due date."
  );

  return sections.join("\n\n");
}

// Main component for Sandbox Setup page.

export default function SandboxSetup({
  initialData = {},
  onConfirm,
  onNext,
  onBack,
  classOptions = DEFAULT_CLASSES,
  groupOptions = DEFAULT_GROUPS,
}) {
  const [selectedClass, setSelectedClass] = useState(
    initialData.className || classOptions[0] //Example class name- Default
  );

  const [selectedGroup, setSelectedGroup] = useState(
    initialData.groupName || groupOptions[0] //Example group name - Default
  );

 const [projectTitle, setProjectTitle] = useState(
  initialData.projectTitle || ""
);
 // Example project instructions - Default
  const [instructions, setInstructions] = useState(
  initialData.instructions || ""
);
// Example resources - Default
  const [resources, setResources] = useState(
    initialData.resources || []
  );

  // State variables for AI Help modal and suggestion handling
  const [showAI, setShowAI] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [improvedInstructions, setImprovedInstructions] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

 // Draft notification and required-field validation
const [saveMessage, setSaveMessage] = useState(false);
const [errors, setErrors] = useState({});

  //Different functions to handle data, upload, navigation and AI suggestions
  const getSetupData = () => ({
    className: selectedClass,          
    groupName: selectedGroup,
    projectTitle,
    instructions,
    resources,
  });
 
// Functions to handle uploading files for resources
  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files || []);

    if (files.length === 0) return;

    setResources((previous) => {
      const newFiles = files.filter(
        (file) =>
          !previous.some(
            (existing) =>
              existing.name === file.name &&
              existing.size === file.size
          )
      );

      return [...previous, ...newFiles];
    });

    event.target.value = "";
    setStatusMessage("");
  };

  // Function to remove a resource from the list
  const removeResource = (index) => {
    setResources((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  };

// Function to improve the instruction for group project using AI
  const handleImproveInstructions = () => {
    if (!instructions.trim()) {
      setStatusMessage("Please enter project instructions first.");
      return;
    }

    const suggestion = createImprovedInstructions(instructions);

    setImprovedInstructions(suggestion);
    setShowSuggestion(true);
    setStatusMessage("");
  };

  const handleUseSuggestion = () => {
    setInstructions(improvedInstructions);
    setShowSuggestion(false);
    setShowAI(false);
    setStatusMessage("Improved instructions added successfully.");
  };

  // Professor can keep the original instructions if htey choose to do so
  const handleKeepOriginal = () => {
    setShowSuggestion(false);
    setShowAI(false);
    setStatusMessage("Your original instructions were kept.");
  };

  // Handles confirmation
  // Saves the current setup as a draft without navigating away
const handleSaveDraft = () => {
  const data = getSetupData();

  if (onConfirm) {
    onConfirm(data);
  }

  setSaveMessage(true);

  setTimeout(() => {
    setSaveMessage(false);
  }, 3000);
};

  // Validates required fields before moving to Groups
const handleContinue = () => {
  const newErrors = {};

  if (!projectTitle.trim()) {
    newErrors.projectTitle = "Project title is required.";
  }

  if (!instructions.trim()) {
    newErrors.instructions = "Project instructions are required.";
  }

  setErrors(newErrors);

  // Stop navigation if any required field is empty
  if (Object.keys(newErrors).length > 0) {
    return;
  }

  if (onNext) {
    onNext(getSetupData());
  } else {
    setStatusMessage("Your setup details are ready for the Groups page.");
  }
};

    // Goes back to the previous page.
  const handleBack = () => {
    onBack?.();
  };

  // JSX structure for the Sandbox Setup page, including form fields, buttons, and modals for AI Help.
  return (
  <div className="sandbox-setup-page">

    {/* Draft saved success notification */}
    {saveMessage && (
      <div
        className="sandbox-toast"
        role="status"
        aria-live="polite"
      >
        <span className="sandbox-toast-icon">
          <span>✓</span>
        </span>

        <div className="sandbox-toast-content">
          <strong>Draft saved successfully!</strong>
          <small>Your changes have been saved.</small>
        </div>

       <button
  type="button"
  className="sandbox-toast-close"
  aria-label="Close notification"
  onClick={() => setSaveMessage(false)}
>
  ×
</button>
      </div>
    )}

    <div className="sandbox-setup-header">
        <div className="sandbox-heading-content">
          <div className="sandbox-heading-icon">👥</div>

          <div>
            <div className="sandbox-title-row">
  <h1>Sandbox Setup</h1>

    {initialData.draftSaved && (
      <span className="sandbox-draft-status">
        Draft
      </span>
    )}

  <InfoTooltip text="Set up your group project instructions and upload any resources students may need." />
</div>

            <p>
              Set up instructions and resources for your group project.
            </p>
          </div>
        </div>
          <button
            className="sandbox-confirm-button"
            onClick={handleSaveDraft}
            type="button"
          >
            Save Draft
          </button>
      </div>

      <div className="sandbox-selection-row">
        <div className="sandbox-selection-field">
          <label htmlFor="sandbox-class">Class</label>
          <select
            id="sandbox-class"
            value={selectedClass}
           onChange={(event) => {
            setSelectedClass(event.target.value);
          }}
          >
            {classOptions.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>

        <div className="sandbox-selection-field">
          <label htmlFor="sandbox-group">Group Project</label>
          <select
            id="sandbox-group"
            value={selectedGroup}
            onChange={(event) => {
              setSelectedGroup(event.target.value);
      
            }}
          >
            {groupOptions.map((groupName) => (
              <option key={groupName} value={groupName}>
                {groupName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <section className="sandbox-setup-card">
        <div className="sandbox-card-heading">
          <h2>Group Project Setup</h2>
          <InfoTooltip text="Enter the project details that will be shared with students in this group project." />
        </div>

        <div className="sandbox-form-field">
          <div className="sandbox-label-row">
           <label htmlFor="sandbox-project-title">
  Project Title <span className="sandbox-required">*</span>
</label>
            <InfoTooltip text="Give your group project a clear title that describes its topic." />
          </div>

         <input
  id="sandbox-project-title"
  type="text"
  value={projectTitle}
  placeholder="Enter project title"
  required
  aria-invalid={!!errors.projectTitle}
  aria-describedby={
    errors.projectTitle ? "sandbox-title-error" : undefined
  }
  onChange={(event) => {
    setProjectTitle(event.target.value);

    setErrors((previous) => ({
      ...previous,
      projectTitle: "",
    }));
  }}
/>

{errors.projectTitle && (
  <p id="sandbox-title-error" className="sandbox-field-error">
    {errors.projectTitle}
  </p>
)}
        </div>

        <div className="sandbox-form-field">
          <div className="sandbox-label-row">
           <label htmlFor="sandbox-instructions">
              Instructions <span className="sandbox-required">*</span>
            </label>
            <InfoTooltip text="Write the instructions students should follow to complete this group project. You can optionally use AI Help to improve your wording." />
          </div>
<textarea
  id="sandbox-instructions"
  value={instructions}
  placeholder="Enter the instructions for your group project..."
  required
  aria-invalid={!!errors.instructions}
  aria-describedby={
    errors.instructions ? "sandbox-instructions-error" : undefined
  }
  onChange={(event) => {
    setInstructions(event.target.value);

    setErrors((previous) => ({
      ...previous,
      instructions: "",
    }));
  }}
  rows={5}
/>

{errors.instructions && (
  <p
    id="sandbox-instructions-error"
    className="sandbox-field-error"
  >
    {errors.instructions}
  </p>
)}
        </div>

        <div className="sandbox-resources-section">
          <div className="sandbox-label-row">
            <label>Resources (Optional)</label>
            <InfoTooltip text="Upload documents, reference materials, or other files students may need for this project." />
          </div>

          <div className="sandbox-resource-actions">
            <label className="sandbox-upload-button">
              <UploadIcon />
              <span>Upload Materials</span>
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.xlsx,.csv"
              />
            </label>
          </div>

          {resources.length > 0 && (
            <div className="sandbox-resource-list">
              {resources.map((file, index) => (
                <div
                  className="sandbox-resource-item"
                  key={`${file.name}-${index}`}
                >
                  <span className="sandbox-file-icon">▤</span>

                  <span className="sandbox-file-name" title={file.name}>
                    {file.name}
                  </span>

                  <button
                    type="button"
                    className="sandbox-remove-file"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => removeResource(index)}
                  >
                    <CloseIcon />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sandbox-card-footer">
          <div className="sandbox-footer-note">
            <InfoTooltip text="You can edit your project details before moving to group management." />
            <span>You can edit these details before continuing.</span>
          </div>

          <div className="sandbox-footer-actions">
            <button
              type="button"
              className="sandbox-back-button"
              onClick={handleBack}
            >
              Return to Sandbox Dashboard
            </button>

            <button
              type="button"
              className="sandbox-continue-button"
              onClick={handleContinue}
            >
              Continue to Groups
              <ArrowIcon />
            </button>
          </div>
        </div>

        {statusMessage && (
          <p className="sandbox-status-message" role="status">
            {statusMessage}
          </p>
        )}
      </section>

      {/* Floating AI Help button */}
      <button
        type="button"
        className="sandbox-ai-floating-button"
        onClick={() => {
          setShowAI(true);
          setShowSuggestion(false);
          setStatusMessage("");
        }}
        aria-label="Open AI Help"
        title="AI Help"
      >
        <SparkleIcon />
      </button>

      {/* AI Help modal */}
      {showAI && (
        <div
          className="sandbox-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowAI(false);
              setShowSuggestion(false);
            }
          }}
        >
          <section
            className="sandbox-ai-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sandbox-ai-title"
          >
            <div className="sandbox-ai-modal-header">
              <div className="sandbox-ai-modal-title">
                <div className="sandbox-ai-modal-icon">
                  <SparkleIcon />
                </div>

                <div>
                  <h2 id="sandbox-ai-title">AI Help</h2>
                  <p>Improve your group project instructions</p>
                </div>
              </div>

              <button
                type="button"
                className="sandbox-modal-close"
                onClick={() => {
                  setShowAI(false);
                  setShowSuggestion(false);
                }}
                aria-label="Close AI Help"
              >
                <CloseIcon />
              </button>
            </div>

            {!showSuggestion ? (
              <div className="sandbox-ai-modal-body">
                <div className="sandbox-ai-description">
                  <SparkleIcon />
                  <p>
                    AI can make your instructions clearer. Your original
                    text stays the same unless you use the suggestion.
                  </p>
                </div>

                <label htmlFor="sandbox-ai-original">
                  Your current instructions
                </label>

                <div
                  id="sandbox-ai-original"
                  className="sandbox-ai-original-text"
                >
                  {instructions.trim() ||
                    "No instructions have been entered yet."}
                </div>

                <button
                  type="button"
                  className="sandbox-ai-primary-button"
                  onClick={handleImproveInstructions}
                  disabled={!instructions.trim()}
                >
                  <SparkleIcon />
                  Improve Instructions
                </button>

                <button
                  type="button"
                  className="sandbox-ai-secondary-button"
                  onClick={() => setShowAI(false)}
                >
                  Keep Original Instructions
                </button>
              </div>
            ) : (
              <div className="sandbox-ai-modal-body">
                <div className="sandbox-ai-suggestion-heading">
                  <SparkleIcon />
                  <h3>Suggested Instructions</h3>
                </div>

                <p className="sandbox-ai-helper-text">
                  Review the suggested version below. Your original
                  instructions are still unchanged.
                </p>

                <div className="sandbox-ai-suggestion-text">
                  {improvedInstructions}
                </div>

                  <button
                    type="button"
                    className="sandbox-ai-primary-button"
                    onClick={handleUseSuggestion}
                  >
                    Use Improved Instructions
                  </button>

                  <button
                    type="button"
                    className="sandbox-ai-secondary-button"
                    onClick={handleKeepOriginal}
                  >
                    Keep Original Instructions
                  </button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
