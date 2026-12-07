import {useState} from 'react';
import './SandboxRubric.css'; 

const SAMPLE_RUBRIC = [{
    id: 1,
    description: "Research & Content Quality",
    points: 25
},{
    id: 2,
    description: "Colaboration & Teamwork",
    points: 20
},{
    id : 3,
    description: "Presentation & Communication",
    points: 15
},{
    id: 4,
    description: "Creativity & Solution Design",
    points: 20
}];

function SandboxRubric({rubric, dueDate, onPrevious, onNext, onSaveDraft}) {
    const [critList, setCritList] = useState(rubric || SAMPLE_RUBRIC);
    const [newDesc, setNewDesc] = useState('');
    const [nextId, setNextId] = useState(100);
    const totalPoints = critList.reduce(
        (sum, c) => sum + Number(c.points || 0),
        0
    );
    const [dueDateState, setDueDate] = useState(
    dueDate ? new Date(dueDate) : new Date()
);
    const [saveMessage, setSaveMessage] = useState(false);

    const dueDateFormatted = dueDateState.toISOString().split('T')[0];

 const handleAdd = () => {
    const description = newDesc.trim() || `New Criterion`;
    setCritList([...critList, {id: nextId, description, points: 0}]);
    setNextId(nextId + 1);
    setNewDesc('');
}

    const handleRemove = (id) => {
        setCritList(critList.filter((c) => c.id !== id));

    }

    const handlePointsChange = (id, newPoints) => {
        setCritList(critList.map((c) => c.id === id ? {...c, points: newPoints} : c));
      
    }

    const handleDescriptionChange = (id, newDescription) => {
        setCritList(critList.map((c) => c.id === id ? {...c, description: newDescription} : c));
       
        
    }

    const getRubricData = () => ({
    rubric: critList,
    dueDate: dueDateState,
});

const handleSaveDraft = () => {
    if (onSaveDraft) {
        onSaveDraft(getRubricData());
    }

    setSaveMessage(true);
};

const handlePublish = () => {
    const confirmed = window.confirm(
        "Are you sure you want to publish this project rubric?"
    );

    if (confirmed && onNext) {
        onNext(getRubricData());
    }
};

    const handleConfirm = () => {
        setShowConfirmationModal(true);
    }


    return (
        <div className="sandbox-rubric">
            {saveMessage && (
    <div className="sandbox-rubric-toast" role="status">
        <span className="sandbox-rubric-toast-icon">✓</span>
        <div className="sandbox-rubric-toast-content">
            <strong>Draft saved successfully!</strong>
            <small>Your rubric changes have been saved.</small>
        </div>
        <button
            type="button"
            className="sandbox-rubric-toast-close"
            onClick={() => setSaveMessage(false)}
            aria-label="Close notification"
        >
            ×
        </button>
    </div>
)}
           <div className="sandbox-rubric-header">
    <h1 className="sandbox-rubric-title">Project Rubric</h1>

    <button
        type="button"
        className="sandbox-rubric-save"
        onClick={handleSaveDraft}
    >
        Save Draft
    </button>
</div>
            <div className="sandbox-rubric-content">
                <div className="sandbox-rubric-criteria">
                    <h2 className="sandbox-rubric-criteria-title">Criteria</h2>
                    <div className="sandbox-rubric-criteria-header">
                        <span className="sandbox-rubric-description-header">Description</span>
                        <span className="sandbox-rubric-points-header">Points</span>
                        <span className="sandbox-rubric-due-header">
                            Due <input
                                type="date"
                                className="sandbox-rubric-due-date"
                                value={dueDateFormatted}
                                onChange={(e) => {
                                    const newDueDate = new Date(e.target.value);
                                    setDueDate(newDueDate);
                                }}
                            />
                        </span>
                    </div>
                    {critList.length === 0 && (
                        <p className="sandbox-rubric-empty">No criteria yet.</p>
                    )}

                    {critList.map((criterion) => (
                        <div key={criterion.id} className="sandbox-rubric-criterion">
                            <input
                                type="text"
                                className="sandbox-rubric-description"
                                value={criterion.description}
                                onChange={(e) => handleDescriptionChange(criterion.id, e.target.value)}
                            />
                            <input
                                type="number"
                                className="sandbox-rubric-points"
                                value={criterion.points}
                                onChange={(e) => {
                                    handlePointsChange(criterion.id, parseInt(e.target.value) || 0);
                                }}
                

                            />
                            <button
                                type="button"
                                className="sandbox-rubric-remove"
                                onClick={() => handleRemove(criterion.id)}
                            >
                                🗑
                            </button>
                        </div>
                    ))}
                    <div className= "sandbox-rubric-total">Total Points: {totalPoints}</div>
                    <div className="sandbox-rubric-add">
                    <button
                        className="sandbox-rubric-add-criterion"
                        onClick={handleAdd}
                    >
                        + Add Criterion
                    </button>
                    </div>
                </div>
                
                <div className="sandbox-rubric-navigation">
    <button
        type="button"
        className="sandbox-rubric-back"
        onClick={() => onPrevious && onPrevious()}
    >
        Previous
    </button>

    <button
        type="button"
        className="sandbox-rubric-next"
        onClick={handlePublish}
    >
        Publish
    </button>
</div>
            </div>
        
            {showConfirmationModal && (
                <div className="sandbox-rubric-confirmation-modal-overlay" onClick={() => setShowConfirmationModal(false)}>
                    <div className="sandbox-rubric-confirmation-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="sandbox-rubric-confirmation-content">
                        <h2 className = "sandbox-rubric-confirmation-title">Your Group Project</h2>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Project Title:</h3>
                            <p className="sandbox-rubric-confirmation-value">{projectTitle}</p>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Due Date:</h3>
                            <p className="sandbox-rubric-confirmation-value">{dueDateFormatted}</p>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Instructions:</h3>
                            <p className="sandbox-rubric-confirmation-value">{instructions}</p>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Resources:</h3>
                            <p className="sandbox-rubric-confirmation-value">{numResources} attached resources.</p>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Groups:</h3>
                            <p className="sandbox-rubric-confirmation-value">{numGroups} groups.</p>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Rubric:</h3>
                            <p className="sandbox-rubric-confirmation-value">{critList.length} criteria, worth {totalPoints} points.</p>
                        </div>
                        <div className="sandbox-rubric-confirmation-navigation">
                            <button 
                            className="sandbox-confirmation-navigation-button sandbox-rubric-confirmation-back"
                            onClick={() => setShowConfirmationModal(false)}>
                                Go Back to Edit
                            </button>
                            <button 
                            className="sandbox-confirmation-navigation-button sandbox-rubric-confirmation-complete"
                            onClick={() => {
                                setShowConfirmationModal(false);
                                onNext && onNext({rubric: critList, dueDate: dueDateState});
                            }}>Complete Sandbox Experience</button>
                        </div>
                    </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default SandboxRubric;
