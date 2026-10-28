//import React from "react";
import "./lockdownSetup.css";

function LockdownSetup({ materials = [], onToggleLock, onPreview }) {
  const getName = (material) => material.name ?? material.title ?? material.label ?? "";
  const isLocked = (material) => material.isLocked ?? material.locked ?? false;

  const lockedMaterials = materials.filter(isLocked);
  const unlockedMaterials = materials.filter((material) => !isLocked(material));

  return (
    <main className="lockdown-setup">
      <header className="lockdown-setup__header">
        <h1>Lockdown Setup</h1>
        <button type="button" onClick={onPreview}>
          Preview
        </button>
      </header>

      <section className="lockdown-setup__content">
        <button
          type="button"
          className="lockdown-setup__course"
          aria-label="Selected class: BIO 4321.01"
        >
          BIO 4321.01
        </button>

        <div className="lockdown-setup__panels">
          <section
            className="lockdown-setup__materials"
            aria-labelledby="exam-materials-heading"
          >
            <h2 id="exam-materials-heading">Exam 1 Materials</h2>

            {lockedMaterials.map((material) => (
              <div className="lockdown-setup__material" key={material.id}>
                <span>{getName(material)}</span>
                <button
                  type="button"
                  className="lockdown-setup__lock-button"
                  onClick={() => onToggleLock?.(material.id)}
                  aria-label={`Unlock ${getName(material)}`}
                  title={`Unlock ${getName(material)}`}
                >
                  🔒
                </button>
              </div>
            ))}

            {unlockedMaterials
              .filter((material) => material.showInMaterials)
              .map((material) => (
                <div className="lockdown-setup__material" key={material.id}>
                  <span>{getName(material)}</span>
                  <button
                    type="button"
                    className="lockdown-setup__lock-button"
                    onClick={() => onToggleLock?.(material.id)}
                    aria-label={`Lock ${getName(material)}`}
                    title={`Lock ${getName(material)}`}
                  >
                    🔓
                  </button>
                </div>
              ))}
          </section>

          <aside
            className="lockdown-setup__warnings"
            aria-labelledby="warnings-heading"
          >
            <h2 id="warnings-heading">Warnings</h2>
            {unlockedMaterials.map((material) => (
              <button
                type="button"
                className="lockdown-setup__warning-material"
                key={material.id}
                onClick={() => material.onClick?.()}
                aria-label={`Open ${getName(material)} warning details`}
              >
                <span>{getName(material)}</span>
                <span aria-hidden="true">◉</span>
              </button>
            ))}
          </aside>
        </div>
      </section>
    </main>
  );
}

export default LockdownSetup;
