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
    const currentDate = new Date();
    const [dueDateState, setDueDate] = useState(dueDate || currentDate);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const projectTitle = project?.projectTitle || "Untitled Project";
    const instructions = project?.instructions || "No instructions provided.";
    const numResources = project?.resources?.length || 0;
    const numGroups = groups?.length || 0;
    const [dueDateValid, setDueDateValid] = useState(dueDate>=currentDate);
    const [dueDateFormatted, setDueDateFormatted]= useState(dueDateState.toLocaleString());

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
        const total = critList.reduce((sum, c)=>sum+c.points, 0);
        setTotalPoints(total);
        allCritPtsValid();

    }

    const handleDueDateChange = (newDueDate = dueDateState) =>{
        setDueDate(new Date (newDueDate));
        setDueDateValid (dueDateState.toISOString() >= currentDate.toISOString());
        setDueDateFormatted(dueDateState.toLocaleString());
    }

    const allCritPtsValid = () =>{
        for (let i = 0; i<critList.length; i ++){
            if (critList[i].points<=0 || critList[i].points == null){
                return false;
            }
        }
        return true;
    }

    return (
        <div className="sandbox-rubric"
            onMouseMove = {()=>{
                handleTotalPointsChange()
                handleDueDateChange()
            }}>
            <h1 className="sandbox-rubric-title">Project Rubric</h1>
            <div className="sandbox-rubric-content">
                <div className="sandbox-rubric-criteria">
                    <h2 className="sandbox-rubric-criteria-title">Criteria</h2>
                    {(!dueDateValid ||!allCritPtsValid()||critList.length<=0) &&
                        <div className = "sandbox-rubric-warning">
                            <p><strong>Warning:</strong> Cannot proceed because</p>
                            <ul>
                                {!dueDateValid &&
                                    <li className="sandbox-rubric-warning-msg">Due date may not occur in the past</li>
                                }
                                {!allCritPtsValid() &&
                                    <li className="sandbox-rubric-warning-msg">All point values must be greater than 0</li>
                                }
                                {critList.length<=0 &&
                                    <li className="sandbox-rubric-warning-msg">Must have at least one criterion</li>
                                }
                            </ul>
                        </div>

                    }
                    <div className="sandbox-rubric-due-header">
                        <label>Due:  
                            <input
                                type="datetime-local"
                                className="sandbox-rubric-due-date"
                                placeholder={dueDateFormatted}
                                //value={dueDateFormatted}
                                onChange={(e) => {handleDueDateChange(e.target.value);}}
                                onClick={(e) => {handleDueDateChange(e.target.value);}}
                                onKeyDown={(e) => {handleDueDateChange(e.target.value);}}
                                onKeyUp={(e) => {handleDueDateChange(e.target.value);}}
                                onMouseMove={(e) => {handleDueDateChange(e.target.value);}}
                                onFocus={(e) => {handleDueDateChange(e.target.value);}}
                                onHover={(e) => {handleDueDateChange(e.target.value);}}
                            />
                        </label>
                    </div>
                    <p>{dueDateState.toLocaleString()}</p>
                    <div className="sandbox-rubric-criteria-header">
                        <span className="sandbox-rubric-description-header">Description</span>
                        <span className="sandbox-rubric-points-header">Points</span>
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
                                onChange={
                                    (e) => {handleDescriptionChange(criterion.id, e.target.value)}
                                }
                            />
                            <input
                                type="number"
                                className="sandbox-rubric-points"
                                value={criterion.points}
                                min = {0}
                                onChange={(e) => {handlePointsChange(criterion.id, parseInt(e.target.value) || null);}}
                                onMouseMove= {(e)=>{handlePointsChange(criterion.id, parseInt(e.target.value) || null);}}
                                onFocus= {(e)=>{handlePointsChange(criterion.id, parseInt(e.target.value) || null);}}
                                onKeyDown={(e)=>{handlePointsChange(criterion.id, parseInt(e.target.value) || null);}}
                                onKeyUp= {(e)=>{handlePointsChange(criterion.id, parseInt(e.target.value) || null);}}
                                onClick= {(e)=>{handlePointsChange(criterion.id, parseInt(e.target.value) || null);}}
                            />

                            <button
                                className="sandbox-rubric-remove"
                                onClick={() => {
                                    handleRemove(criterion.id)
                                    handleTotalPointsChange()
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
                    <button 
                        className="sandbox-rubric-next"
                        disabled = {!dueDateValid || !allCritPtsValid() || critList.length<=0} 
                        onClick={()=>setShowConfirmationModal(true)}
                        >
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
