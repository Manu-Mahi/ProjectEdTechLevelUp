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

function SandboxRubric({project, groups, rubric, dueDate, onPrevious, onNext}) {
    const [critList, setCritList] = useState(rubric || SAMPLE_RUBRIC);
    const [newDesc, setNewDesc] = useState('');
    const [nextId, setNextId] = useState(100);
    const [totalPoints, setTotalPoints] = useState(critList.reduce((sum, c) => sum + c.points, 0));
    const [dueDateState, setDueDate] = useState(dueDate || new Date());
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const projectTitle = project?.projectTitle || "Untitled Project";
    const instructions = project?.instructions || "No instructions provided.";
    const numResources = project?.resources?.length || 0;
    const numGroups = groups?.length || 0;

    const dueDateFormatted = dueDateState.toISOString().split('T')[0];

    const handleAdd = () => {
        const description = newDesc.trim() || `New Criterion`;
        setCritList([...critList, {id: nextId, description, points: 0}]);
        setNextId(nextId + 1);
        setNewDesc('');
        handleTotalPointsChange();
    }

    const handleRemove = (id) => {
        setCritList(critList.filter((c) => c.id !== id));
        handleTotalPointsChange();
    }

    const handlePointsChange = (id, newPoints) => {
        setCritList(critList.map((c) => c.id === id ? {...c, points: newPoints} : c));
        handleTotalPointsChange();
    }

    const handleDescriptionChange = (id, newDescription) => {
        setCritList(critList.map((c) => c.id === id ? {...c, description: newDescription} : c));
        handleTotalPointsChange();
    }

    const handleTotalPointsChange = () => {
        const total = critList.reduce((sum, c) => sum + c.points, 0);
        setTotalPoints(total);
    }

    const handleConfirm = () => {
        setShowConfirmationModal(true);
    }


    return (
        <div className="sandbox-rubric">
            <h1 className="sandbox-rubric-title">Project Rubric</h1>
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
                                onClick={handleTotalPointsChange}
                            />
                            <input
                                type="number"
                                className="sandbox-rubric-points"
                                value={criterion.points}
                                onChange={(e) => {
                                    handlePointsChange(criterion.id, parseInt(e.target.value) || 0);
                                }}
                                onClick={handleTotalPointsChange}

                            />
                            <button
                                className="sandbox-rubric-remove"
                                onClick={() => {
                                    handleRemove(criterion.id);
                                    handleTotalPointsChange();
                                }}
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
                    <button className="sandbox-rubric-back" onClick={() => onPrevious&&onPrevious()}>
                        Return to Group Management
                    </button>
                    <button className="sandbox-rubric-next" onClick={() => setShowConfirmationModal(true)}>
                        View Project Summary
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
