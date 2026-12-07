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

function SandboxGroups({
  groups,
  onPrevious,
  onNext,
  onSaveDraft,
}) {
  //groups for Add and Remvoe
  const [list, setList] = useState(groups || SAMPLE_GROUPS);
  const [newName, setNewName] = useState('');
  const [nextId, setNextId] = useState(100);
  const [memberInputs, setMemberInputs] = useState({});
  const [saveMessage, setSaveMessage] = useState(false);

  const handleAdd = () => {
    const name = newName.trim() || `Group ${list.length + 1}`;
    setList([...list, { id: nextId, name, members: [] }]);
    setNextId(nextId + 1);
    setNewName('');
  };

  const handleRemove = (id) => {
    let group = list.find((g) => g.id === id);
    group.members.forEach((member) => {
      handleRemoveMember(id, member);
    });
    setLastRemovedGroup(group);
    setList(list.filter((g) => g.id !== id));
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
  const handleSaveDraft = () => {
  if (onSaveDraft) {
    onSaveDraft(list);
  }

  setSaveMessage(true);

  setTimeout(() => {
    setSaveMessage(false);
  }, 3000);
};

  return (
    <div className="sandbox-groups">

      {/* Draft saved notification */}
      {saveMessage && (
        <div className="sandbox-groups-toast" role="status" aria-live="polite">
          <span className="sandbox-groups-toast-icon">✓</span>

          <div className="sandbox-groups-toast-content">
            <strong>Draft saved successfully!</strong>
            <small>Your group changes have been saved.</small>
          </div>

          <button
            type="button"
            className="sandbox-groups-toast-close"
            aria-label="Close notification"
            onClick={() => setSaveMessage(false)}
          >
            ×
          </button>
        </div>
      )}

      {/* Page header */}
      <div className="sandbox-groups-header">
        <div>
          <h1 className="sandbox-groups-title">
            Create and Manage Groups
          </h1>

          <p className="sandbox-groups-subtitle">
            Set up the student groups for this group project. You can add or
            remove groups, and add or remove the participants in each group.
          </p>
        </div>

        <button
          type="button"
          className="sandbox-groups-save-button"
          onClick={handleSaveDraft}
        >
          Save Draft
        </button>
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
            <div key={group.id} className="sandbox-groups-row">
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
                      println("Selected group: " + selectedGroup.name);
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

      {/* Bottom navigation buttons */}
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
        onClick={() => onNext && onNext(list)}
      >
        Continue to Rubric
      </button>
    </div>
    </div>

);

}

export default SandboxGroups;