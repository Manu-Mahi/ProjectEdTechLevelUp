// SandboxGroups.jsx
import { useState } from 'react';
import './SandboxGroups.css';

//sample data
const STUDENTS = [
  { id: 1, name: 'Alex', group: 1 },
  { id: 2, name: 'Priya', group: 1 },
  { id: 3, name: 'Jordan', group: 1 },
  { id: 4, name: 'Sam', group: 2 },
  { id: 5, name: 'Riya', group: 2 },
  { id: 6, name: 'Daniel', group: 2 },
  { id: 7, name: 'Mia', group: 3 },
  { id: 8, name: 'Ethan', group: 3 },
  { id: 9, name: 'Noah', group: 3 },
  { id: 10, name: 'Olivia', group: 0 },
  { id: 11, name: 'Liam', group: 0 },
  { id: 12, name: 'Ava', group: 0 },
  { id: 13, name: 'Sophia', group: 0 },
  { id: 14, name: 'Jackson', group: 0 },
  { id: 15, name: 'Isabella', group: 0 },
];

const SAMPLE_GROUPS = [
  { id: 1, name: 'Group 1', members: STUDENTS.filter((s) => s.group === 1).map((s) => s) },
  { id: 2, name: 'Group 2', members: STUDENTS.filter((s) => s.group === 2).map((s) => s) },
  { id: 3, name: 'Group 3', members: STUDENTS.filter((s) => s.group === 3).map((s) => s) },
];

 let selectedGroup = SAMPLE_GROUPS[0];

function SandboxGroups({ groups, onPrevious, onNext, onSaveDraft }) {
  const [list, setList] = useState(groups || SAMPLE_GROUPS);
  const [newName, setNewName] = useState('');
  const [nextId, setNextId] = useState(100);
  //const [memberInputs, setMemberInputs] = useState({});
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [showDeletionConfirmation, setShowDeletionConfirmation] = useState(false);
  const [lastRemovedGroup, setLastRemovedGroup] = useState(null);
  const [showUndoNotification, setShowUndoNotification] = useState(false);
  const [saveMessage, setSaveMessage] = useState(false);
  const [isDraftSaved, setIsDraftSaved] = useState(false);

  //next stays off until there is a group and every group has someone in it
  const emptyGroups = list.filter((g) => g.members.length === 0);
  const canContinue = list.length > 0 && emptyGroups.length === 0;
 
const handleSaveDraft = () => {
  onSaveDraft?.(list);
  setIsDraftSaved(true);
  setSaveMessage(true);

  setTimeout(() => {
    setSaveMessage(false);
  }, 3000);
};

  const handleAdd = () => {
    const name = newName.trim() || `Group ${list.length + 1}`;
    setList([...list, { id: nextId, name, members: [] }]);
    setNextId(nextId + 1);
    setNewName('');
  };

 const handleRemove = (id) => {
  const group = list.find((g) => g.id === id);

  if (!group) return;

  group.members.forEach((member) => {
    member.group = 0;
  });

  setLastRemovedGroup(group);
  setList((previous) => previous.filter((g) => g.id !== id));
};

  const handleAddMember = (groupId, member) => {
    /*const name = (memberInputs[groupId] || '').trim();
    if (!name) return;
    setList(
      list.map((g) =>
        g.id === groupId && !g.members.includes(name)
          ? { ...g, members: [...g.members, name] }
          : g
      )
    );
    setMemberInputs({ ...memberInputs, [groupId]: '' });*/
    member.group = groupId;
    setList(
      list.map((g) =>
        g.id === groupId
          ? { ...g, members: [...g.members, member] }
          : g
      )
    );
  };

  const handleRemoveMember = (groupId, member) => {
    member.group = 0; // Reset the group of the removed member
    setList(
      list.map((g) =>
        g.id === groupId
          ? { ...g, members: g.members.filter((m) => m !== member) }
          : g
      )
    );
  };
 
  const handleShowAddMemberModal = () => {
    setShowAddMemberModal(true);
  };

  const handleCloseAddMemberModal = () => {
    setShowAddMemberModal(false);
  };

  const handleShowDeletionConfirmation = () => {
    setShowDeletionConfirmation(true);
  };

  const handleCloseDeletionConfirmation = () => {
    setShowDeletionConfirmation(false);
  };

  const handleUndo = () => {
    if (lastRemovedGroup) {
      setList([...list, lastRemovedGroup]);
      setLastRemovedGroup(null);
    }
  };

  const handleCloseUndoNotification = () => {
    setShowUndoNotification(false);
  };

  const handleShowUndoNotification = () => {
    setShowUndoNotification(true);
  };

 return (
    <div className="sandbox-groups">

      {saveMessage && (
        <div className="sandbox-toast" role="status" aria-live="polite">
          <span className="sandbox-toast-icon">
            <span>✓</span>
          </span>

          <div className="sandbox-toast-content">
            <strong>Draft saved successfully!</strong>
            <small>Your group changes have been saved.</small>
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
    <div className="sandbox-groups-header">
  <div className="sandbox-groups-title-row">
    <h1 className="sandbox-groups-title">Create and Manage Groups</h1>

    {isDraftSaved && (
      <span className="sandbox-draft-status">Draft</span>
    )}
  </div>

  <button
    type="button"
    className="sandbox-groups-button"
    onClick={handleSaveDraft}
  >
    Save Draft
  </button>
</div>
      <p className="sandbox-groups-subtitle">
         Set up the student groups for this group project. You can add or
        remove groups, and add or remove the participants in each group.
      </p>
      <div className="sandbox-groups-warning">
        <strong>Note:</strong> This is a sandbox environment. Saved drafts
        will be available when you return to this project, but changes will
        not affect the actual project.
      </div>

      <div className="sandbox-groups-columns">
        <section className="sandbox-groups-card">
          <h2 className="sandbox-groups-heading">Groups ({list.length})</h2>

          {list.length === 0 && (
            <p className="sandbox-groups-empty">
              No groups yet. Add your first group on the right.
            </p>
          )}

          {list.map((group) => (
            <div
              key={group.id}
              className={`sandbox-groups-row${
                group.members.length === 0 ? ' sandbox-groups-row--empty' : ''
              }`}
            >
              <div className="sandbox-groups-info">
                <p className="sandbox-groups-name">{group.name}</p>

                {group.members.length === 0 ? (
                  <p className="sandbox-groups-members">No members yet</p>
                ) : (
                  <ul className="sandbox-groups-chips">
                    {group.members.map((member) => (
                      <li key={member.id} className="sandbox-groups-chip">
                        {member.name}
                        <button
                          type="button"
                          className="sandbox-groups-chip-remove"
                          aria-label={`Remove ${member.name} from ${group.name}`}
                          onClick={() => handleRemoveMember(group.id, member)}
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="sandbox-groups-member-add">
                  <button
                    type="button"
                    className="sandbox-groups-button sandbox-groups-member-button"
                    aria-label={`Add participant to ${group.name}`}
                    onClick={() => {
                      selectedGroup = group;
                      handleShowAddMemberModal(selectedGroup.id);
                    }
                  }>
                    Add Participant
                    </button>
                </div>
              </div>

              <button
                type="button"
                className="sandbox-groups-remove"
                aria-label={`Remove ${group.name}`}
                onClick={() => {
                  selectedGroup = group;
                  handleShowDeletionConfirmation(group.id);
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </section>

        {/*add new group*/}
        <section className="sandbox-groups-card sandbox-groups-card--add">
          <h2 className="sandbox-groups-heading">Add Group</h2>
          <label className="sandbox-groups-label" htmlFor="new-group-name">
            Group name
          </label>
          <input
            id="new-group-name"
            className="sandbox-groups-input"
            type="text"
            placeholder="Example: Group 4"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button
            type="button"
            className="sandbox-groups-button sandbox-groups-button--primary"
            onClick={handleAdd}
          >
            + Add Group
          </button>
        </section>
      </div>

      {/*tells the user why next is off*/}
      {!canContinue && (
        <div className="sandbox-groups-validation" role="alert">
          <strong>Before you continue</strong>
          <ul>
            {list.length === 0 && <li>Add at least one group.</li>}
            {emptyGroups.map((g) => (
              <li key={g.id}>
                {g.name} has no participants. Add someone or delete the group.
              </li>
            ))}
          </ul>
        </div>
      )}

      {/*nav buttons*/}
      <div className="sandbox-groups-actions">
        <button
          type="button"
          className="sandbox-groups-button"
          onClick={() => onPrevious && onPrevious()}
        >
          Previous
        </button>
        <button
          type="button"
          className="sandbox-groups-button sandbox-groups-button--primary"
          disabled={!canContinue}
          onClick={() => canContinue && onNext && onNext(list)}
        >
          Continue to Rubric →

        </button>
      </div>

      {showAddMemberModal && (
        <div className="sandbox-groups-dialog-overlay" onClick={handleCloseAddMemberModal}>
          <div className="sandbox-groups-dialog" onClick={(e) => e.stopPropagation()}>
              <h2 className="sandbox-groups-dialog-heading">Add Participant to {selectedGroup.name}</h2>
              <div className="sandbox-groups-dialog-subtitle">
                <p>Select a participant from the list below to add to {selectedGroup.name}. Only participants not already in a group are shown.</p>
                <ul className="sandbox-groups-dialog-list">
                {STUDENTS.filter(
                    (student) =>
                      !list.some((group) =>
                        group.members.some((member) => member.id === student.id)
                      )
                  ).map((student) => (
                    <li key={student.id} className="sandbox-groups-dialog-item">
                      <button
                        type="button"
                        className="sandbox-groups-dialog-button"
                        onClick={() => {
                          handleAddMember(selectedGroup.id, student);
                          setShowAddMemberModal(false);
                        }}
                      >
                        {student.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                className="sandbox-groups-dialog-close"
                onClick={() => handleCloseAddMemberModal()}
              >
                Close
              </button>
          </div>
        </div>
      )}

      {showDeletionConfirmation && (
      <div className="sandbox-groups-dialog-overlay" onClick={handleCloseDeletionConfirmation}>
        <div className="sandbox-groups-dialog" onClick={(e) => e.stopPropagation()}>
          <h2 className="sandbox-groups-dialog-heading">Confirm Deletion</h2>
          <div className="sandbox-groups-dialog-subtitle">
            <p>Are you sure you want to delete {selectedGroup.name}?</p>
          </div>
          <div className="sandbox-groups-dialog-actions">
            <button
              type="button"
              className="sandbox-groups-dialog-button"
              onClick={() => setShowDeletionConfirmation(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="sandbox-groups-dialog-button sandbox-groups-remove-button"
              onClick={() => {
                handleRemove(selectedGroup.id);
                setShowDeletionConfirmation(false);
                handleShowUndoNotification(selectedGroup);
              }}
            >
              I want to delete {selectedGroup.name}
            </button>
          </div>
        </div>
      </div>
    )}

    {showUndoNotification && (
      <div className="sandbox-groups-dialog-overlay" onClick={handleCloseUndoNotification}>
        <div className="sandbox-groups-dialog">
          <h2 className="sandbox-groups-dialog-heading">Group deleted.</h2>
          <p className="sandbox-groups-dialog-subtitle">
            {lastRemovedGroup.name} has been deleted. You can undo this action.
          </p>
          <div className="sandbox-groups-dialog-actions">
            <button 
              type="button"
              className="sandbox-groups-dialog-button"
              onClick={handleUndo}
            >Undo</button>
            <button 
              type="button"
              className="sandbox-groups-dialog-button sandbox-groups-remove-button"
              onClick={handleCloseUndoNotification}
            >Close</button>
          </div>
        </div>
      </div>
    )}

    </div>

);

}

export default SandboxGroups;