// SandboxGroups.jsx
import { useState } from 'react';
import './SandboxGroups.css';

//sample data
const SAMPLE_GROUPS = [
  { id: 1, name: 'Group 1', members: ['Alex', 'Priya', 'Jordan'] },
  { id: 2, name: 'Group 2', members: ['Sam', 'Riya', 'Daniel'] },
  { id: 3, name: 'Group 3', members: ['Mia', 'Ethan', 'Noah'] },
];

function SandboxGroups({ groups, onPrevious, onNext }) {
  //groups for Add and Remvoe
  const [list, setList] = useState(groups || SAMPLE_GROUPS);
  const [newName, setNewName] = useState('');
  const [nextId, setNextId] = useState(100);

  const handleAdd = () => {
    const name = newName.trim() || `Group ${list.length + 1}`;
    setList([...list, { id: nextId, name, members: [] }]);
    setNextId(nextId + 1);
    setNewName('');
  };

  const handleRemove = (id) => {
    setList(list.filter((g) => g.id !== id));
  };

  return (
    <div className="sandbox-groups">
      <h1 className="sandbox-groups-title">Create and Manage Groups</h1>
      <p className="sandbox-groups-subtitle">
        Set up the student groups for this group project. You can add a new
        group or remove one you no longer need.
      </p>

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
              <div>
                <p className="sandbox-groups-name">{group.name}</p>
                <p className="sandbox-groups-members">
                  {group.members.length > 0
                    ? group.members.join(', ')
                    : 'No members yet'}
                </p>
              </div>
              <button
                type="button"
                className="sandbox-groups-remove"
                aria-label={`Remove ${group.name}`}
                onClick={() => handleRemove(group.id)}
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
          onClick={() => onNext && onNext(list)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default SandboxGroups;