
import { useState } from "react";

import "./LockdownSetup.css"; // CSS file imported for styling(colors, fonts, layout, etc.)
const COURSES = ["BIO 4321.01", "CHEM 4321.01"];
function LockdownSetup({
  initialCourse = "BIO 4321.01",
  initialDraft = null,
  onBack,
  materials = [],
 availableMaterials = [
  { id: "existing-reading-3", name: "Reading 3" }, //examples of exisitng materials that professors can choose from
  { id: "existing-lecture-4", name: "Lecture 4" },
  { id: "existing-reading-4", name: "Reading 4" },
],
    onToggleLock,
  onSaveDraft,
  onPreview,
  onUploadMaterial, //Func for uploading new materials
  onAddExistingMaterial, //Func for adding existing materials to the course
}) 

{

  const [selectedCourse, setSelectedCourse] = useState(
  COURSES.includes(initialDraft?.course)
    ? initialDraft.course
    : COURSES.includes(initialCourse)
      ? initialCourse
      : COURSES[0]
);

// Tracks whether the professor has saved a draft.
const [isDraftSaved, setIsDraftSaved] = useState(
  Boolean(initialDraft?.draftSaved)
);

// Displays the save confirmation message.
const [saveMessage, setSaveMessage] = useState("");

  // Stores the Chemistry course materials.
  // All three materials start as locked.
  const [chemMaterials, setChemMaterials] = useState(
  initialDraft?.course === "CHEM 4321.01"
    ? initialDraft.materials
    : [
        { id: "chem-lecture-1", name: "Lecture 1", isLocked: true },
        { id: "chem-lecture-2", name: "Lecture 2", isLocked: true },
        { id: "chem-formula-sheet", name: "Formula Sheet", isLocked: true },
      ]
);

  // Controls whether the Add Material section is visible.
const [showAddMaterial, setShowAddMaterial] = useState(false);

// Stores the name entered by the professor.
const [materialName, setMaterialName] = useState("");

// Stores the file selected from the computer.
const [selectedFile, setSelectedFile] = useState(null);

// Stores newly added materials locally when parent callbacks
// are not connected yet.
const [localAddedMaterials, setLocalAddedMaterials] = useState([]);

  // Gets the material's name.
  // Different materials might store their names using different property names.
  const getName = (material) =>
    material.name ?? material.title ?? material.label ?? "";

  // To checl  whether a material is locked.
  // If isLocked is unavailable, it checks the locked property instead.
  // If neither property exists, the material is treated as unlocked.
  const isLocked = (material) =>
    material.locked ?? material.isLocked ?? false;

  // Gets the original materials for the selected course.
const courseMaterials =
  selectedCourse === "BIO 4321.01"
    ? materials
    : chemMaterials;

// Gets any materials added locally to the selected course.
const additionalMaterials = localAddedMaterials.filter(
  (material) => material.course === selectedCourse
);

// Combines the original materials and newly added materials.
const selectedMaterials = [
  ...courseMaterials,
  ...additionalMaterials,
];

// Collects the current course and material settings.
const getSetupData = () => ({
  course: selectedCourse,
  materials: selectedMaterials.map((material) => ({
    ...material,
    file:
      typeof File !== "undefined" && material.file instanceof File
        ? {
            name: material.file.name,
            size: material.file.size,
            type: material.file.type,
            lastModified: material.file.lastModified,
          }
        : material.file,
  })),
});

// Saves the current setup as a draft.
const handleSaveDraft = () => {
  onSaveDraft?.(getSetupData());

  setIsDraftSaved(true);
  setSaveMessage("Draft saved successfully!");

  setTimeout(() => setSaveMessage(""), 3000);
};
  // Creates a list containing only the locked materials.
  // This is used to calculate the locked materials count.
  const lockedMaterials = selectedMaterials.filter(isLocked);

  // Displays all materials, whether they are locked or unlocked.
  // Unlocking a material should change its status, not remove it from the list.
  const visibleMaterials = selectedMaterials;

      // Uploades new matrial when professor clicks the Upload Material button
const handleUploadMaterial = () => {

  // A file and a name are both required.
  if (!selectedFile || !materialName.trim()) {
    alert("Please enter a material name and select a file.");
    return;
  }

  // Creates an object containing the new material's information.
  const newMaterial = {
    id: `${selectedCourse}-${Date.now()}`,
    name: materialName.trim(),
    isLocked: true,     // new materials are locked by default
    course: selectedCourse,
    file: selectedFile,
    source: "upload",
  };

  // If the parent component handles uploads, send it the material.
  if (onUploadMaterial && selectedCourse === "BIO 4321.01") {
    onUploadMaterial(newMaterial);
  } else {
    // Otherwise, add it locally so the interface can be tested.
    setLocalAddedMaterials((previous) => [
      ...previous,
      newMaterial,
    ]);
  }

  // Clears the form after adding the material.
  setMaterialName("");
  setSelectedFile(null);
  setShowAddMaterial(false);
};


// Adds a material that exists in the course
const handleAddExistingMaterial = (materialId) => {

  // Finds the selected material in the available course materials.
  const existingMaterial = availableMaterials.find(
    (material) => material.id === materialId
  );

  if (!existingMaterial) return;

  // The new exam material starts as locked.
  const newMaterial = {
    ...existingMaterial,
    isLocked: true,
    course: selectedCourse,
    source: "existing",
  };

  // If the parent handles adding existing materials, notify it.
   if (onAddExistingMaterial && selectedCourse === "BIO 4321.01") {
    onAddExistingMaterial(newMaterial);
  } else {
    // Otherwise, add it locally for testing.
    setLocalAddedMaterials((previous) => [
      ...previous,
      newMaterial,
    ]);
  }
   setShowAddMaterial(false);
};
  //Runs when profesors wants to enable or disable access to material by locking or unlocking it
const handleToggleLock = (material) => {

  // Checks whether the material was added locally.
  const isLocalMaterial = localAddedMaterials.some(
    (item) => item.id === material.id
  );

  if (isLocalMaterial) {

    // Updates the lock status of a locally added material.
    setLocalAddedMaterials((previousMaterials) =>
      previousMaterials.map((item) =>
        item.id === material.id
          ? { ...item, isLocked: !item.isLocked }
          : item
      )
    );

  } else if (selectedCourse === "BIO 4321.01") {

    // BIO materials are updated through the parent component.
    onToggleLock?.(material.id);

  } else {

    // CHEM materials are updated using local state.
    setChemMaterials((previousMaterials) =>
      previousMaterials.map((item) =>
        item.id === material.id
          ? { ...item, isLocked: !item.isLocked }
          : item
      )
    );

    onToggleLock?.(material.id);
  }
};
  return (
    <main className="lockdown-setup">

      {/* =====================================
          PAGE HEADER
          Displays the page title and Preview button.
      ====================================== */}

      <header className="lockdown-setup__header">

        <div className="lockdown-setup__heading">

          {/* Lock icon beside the page title */}
          <div className="lockdown-setup__icon">
            <span>🔒</span>
          </div>

          <div>
      <div className="lockdown-setup__title-row lockdown-setup__title-row--page">
        <h1>Lockdown Setup</h1>
        {isDraftSaved && (
          <span className="lockdown-setup__draft-status">
            Draft
          </span>
        )}

        <div className="lockdown-setup__tooltip">
          <span
            className="lockdown-setup__info"
            tabIndex={0}
            aria-label="Choose which course materials are locked or accessible to students during an exam."
          >
            i
          </span>

          <span className="lockdown-setup__tooltip-text lockdown-setup__tooltip-text--below">
            Choose which course materials are locked or accessible to students during an exam.
          </span>
        </div>
      </div>

      <p>
        Manage student access to course materials during exams.
      </p>
    </div>

        </div>

        {/* Clicking this button calls the onPreview function */}
     <div className="lockdown-setup__page-actions">
  <button
    type="button"
    className="lockdown-setup__save-draft"
    onClick={handleSaveDraft}
  >
    Save Draft
  </button>
</div>

      </header>

{saveMessage && (
  <div
    className="lockdown-setup__toast"
    role="status"
    aria-live="polite"
  >
    <span className="lockdown-setup__toast-icon">✓</span>

    <div className="lockdown-setup__toast-content">
      <strong>Draft saved successfully!</strong>
      <small>Your changes have been saved.</small>
    </div>

    <button
      type="button"
      className="lockdown-setup__toast-close"
      aria-label="Close notification"
      onClick={() => setSaveMessage("")}
    >
      ×
    </button>
  </div>
)}

      {/* =====================================
          COURSE SELECTOR AND MATERIALS
      ====================================== */}

      <section className="lockdown-setup__content">

        {/* Course dropdown.
            If professor wants to select a different course, it updates the selected course. */}
        <select
          className="lockdown-setup__course"
          value={selectedCourse}
          onChange={(event) => setSelectedCourse(event.target.value)}
          aria-label="Select course"
        >
          <option value="BIO 4321.01">BIO 4321.01</option>
          <option value="CHEM 4321.01">CHEM 4321.01</option>
        </select>


        {/* =====================================
            MATERIALS CARD
            Displays the selected course's materials.
        ====================================== */}

        <section className="lockdown-setup__materials">

          {/* Heading, description, and locked material count */}
          <div className="lockdown-setup__materials-header">

            <div>

              <div className="lockdown-setup__title-row">

                <h2>Exam 1 Materials</h2>

                {/* Information icon with a tooltip.
                    The tooltip appears when the user hovers over the icon. */}
                <div className="lockdown-setup__tooltip">
                  <span className="lockdown-setup__info">i</span>

                  <span className="lockdown-setup__tooltip-text">
                    Choose which course materials students can
                    access while taking the exam.
                  </span>
                </div>

              </div>

              <p>
                Manage the availability of readings and lectures
                during the exam.
              </p>

            </div>

            {/* Shows how many materials are currently locked.
                Example: 2 of 3 locked. */}
            {/* Shows the locked count and Add Material button. */}
<div className="lockdown-setup__header-actions">

  <span className="lockdown-setup__count">
    {lockedMaterials.length} of {selectedMaterials.length} locked
  </span>

  {/* Opens or closes the material management section. */}
  <button
    type="button"
    className="lockdown-setup__add-button"
    onClick={() => setShowAddMaterial(!showAddMaterial)}
  >
    <span>+</span>
    Add Material
  </button>

</div>


          </div>


          {/* =====================================
              MATERIAL LIST
              Displays each material and its lock status.
          ====================================== */}

          <div className="lockdown-setup__material-list">

            {/* map() goes through each visible material
                and creates a separate row for it. */}
            {visibleMaterials.map((material) => {

              // Checks whether this particular material is locked.
              const locked = isLocked(material);

              return (
                <div
                  className={`lockdown-setup__material ${
                    locked
                      ? "lockdown-setup__material--locked"
                      : "lockdown-setup__material--unlocked"
                  }`}
                  key={material.id}
                >

                  {/* Material name and its current status */}
                  <div className="lockdown-setup__material-info">

                    <span className="lockdown-setup__material-name">
                      {getName(material)}
                    </span>

                    {/* The status text changes depending on whether
                        the material is locked or unlocked. */}
                    <span
                      className={`lockdown-setup__status ${
                        locked
                          ? "lockdown-setup__status--locked"
                          : "lockdown-setup__status--unlocked"
                      }`}
                    >
                      <span className="lockdown-setup__status-dot" />

                      {locked ? "Locked" : "Unlocked"}
                    </span>

                  </div>


                  {/* Lock button and its information tooltip */}
                  <div className="lockdown-setup__actions">

                    {/* Explains what the current lock status means */}
                    <div className="lockdown-setup__tooltip">

                      <span className="lockdown-setup__info">i</span>

                      <span className="lockdown-setup__tooltip-text">
                        {locked
                          ? "This material is restricted during the exam. Select the lock to make it accessible."
                          : "Students can access this material during the exam. Select the lock to restrict access."}
                      </span>

                    </div>

                    {/* Clicking the button changes the material's
                        status from locked to unlocked, or vice versa. */}
                    <button
                      type="button"
                      className="lockdown-setup__lock-button"
                      onClick={() => handleToggleLock(material)}
                      aria-label={`${locked ? "Unlock" : "Lock"} ${getName(material)}`}
                      title={`${locked ? "Unlock" : "Lock"} ${getName(material)}`}
                    >
                      {locked ? "🔒" : "🔓"}
                    </button>

                  </div>

                </div>
              );
            })}


            {/* Displays a message if there are no materials to show. */}
            {visibleMaterials.length === 0 && (
              <p className="lockdown-setup__empty">
                No materials have been added yet.
              </p>
            )}

          </div>


          {/* =====================================
              REMEMBER FOOTER
              Explains what locked and unlocked mean.
          ====================================== */}

          <div className="lockdown-setup__footer">

            <span>ⓘ</span>

            <p>
              <strong>Remember:</strong> Locked materials are
              restricted during the exam, while unlocked materials
              remain accessible to students.
            </p>

                    </div>

        </section>

        {/* Bottom navigation buttons */}
        <div className="lockdown-setup__bottom-actions">
          <button
            type="button"
            className="lockdown-setup__previous"
            onClick={onBack}
          >
            Previous
          </button>

          <button
            type="button"
            className="lockdown-setup__preview"
            onClick={() => onPreview?.(getSetupData())}
          >
            Preview Before Publishing →
          </button>
        </div>

      </section>
      {/* Add Material Popup */}
{showAddMaterial && (
  <div
    className="lockdown-modal-overlay"
    onClick={() => setShowAddMaterial(false)}
  >
    <div
      className="lockdown-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lockdown-add-material-title"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="lockdown-modal-close"
        onClick={() => setShowAddMaterial(false)}
        aria-label="Close Add Material popup"
      >
        ×
      </button>

      <div className="lockdown-setup__add-panel">
        <h3 id="lockdown-add-material-title">Add Course Material</h3>

        <p>
          Upload a new file or select an existing course material.
        </p>

        <div className="lockdown-setup__add-options">

      {/* OPTION 1: UPLOAD A NEW FILE */}
      <div className="lockdown-setup__add-option">

        <h4>
          <span>↑</span> Upload New Material
        </h4>

        {/* Professor enters the material's name. */}
        <label htmlFor="material-name">
          Material Name
        </label>

        <input
          id="material-name"
          type="text"
          className="lockdown-setup__input"
          placeholder="Example: Lecture 3"
          value={materialName}
          onChange={(event) => setMaterialName(event.target.value)}
        />

        {/* Allows the professor to select a file. */}
        <label htmlFor="material-file">
          Select File
        </label>

        <input
          id="material-file"
          type="file"
          className="lockdown-setup__file-input"
          accept=".pdf,.ppt,.pptx,.doc,.docx"
          onChange={(event) =>
            setSelectedFile(event.target.files?.[0] ?? null)
          }
        />

        {/* Adds the selected file to the materials list. */}
        <button
          type="button"
          className="lockdown-setup__add-submit"
          onClick={handleUploadMaterial}
        >
          Upload Material
        </button>

      </div>


      {/* OPTION 2: ADD AN EXISTING COURSE FILE */}
      <div className="lockdown-setup__add-option">

        <h4>
          <span>▤</span> Existing Course Materials
        </h4>

        <label htmlFor="existing-material">
          Choose a material
        </label>

        {/* Displays materials that have not already been added. */}
        <select
          id="existing-material"
          className="lockdown-setup__input"
          defaultValue=""
        >

          <option value="" disabled>
            Select a material
          </option>

          {availableMaterials
            .filter(
              (item) =>
                !selectedMaterials.some(
                  (selected) => selected.id === item.id
                )
            )
            .map((item) => (
              <option key={item.id} value={item.id}>
                {getName(item)}
              </option>
            ))}

        </select>

        {/* Adds the selected existing material. */}
        <button
          type="button"
          className="lockdown-setup__add-submit"
          onClick={() => {
            const select = document.getElementById("existing-material");

            if (select.value) {
              handleAddExistingMaterial(select.value);
              select.value = "";
            }
          }}
        >
          Add Existing Material
        </button>

          </div> {/* End Existing Material option */}

    </div> {/* End add-options */}

  </div> {/* End add-panel */}

</div> {/* End modal */}

</div>
)}
    </main>
  );
}

// Makes this component available for use in other files.
export default LockdownSetup;
