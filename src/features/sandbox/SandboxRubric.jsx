import {useState} from 'react';
import {useEffect} from 'react';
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

//keeps only the digits and drops leading zeros (025 becomes 25)
const cleanPoints = (value) => {
    const digits = String(value).replace(/\D/g, '');
    return digits === '' ? '' : parseInt(digits, 10);
};

function SandboxRubric({project, groups, rubric, dueDate, onPrevious, onNext, onSaveDraft, onSetup}) {
    const [critList, setCritList] = useState(
        Array.isArray(rubric) ? rubric : SAMPLE_RUBRIC
    );
    const [newDesc, setNewDesc] = useState('');
    const [nextId, setNextId] = useState(100);
    const [totalPoints, setTotalPoints] = useState(critList.reduce((sum, c) => sum +  Number(c.points||0), 0));
    const currentDate = new Date();
    const [dueDateState, setDueDate] = useState(new Date(dueDate) || currentDate);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const projectTitle = project?.projectTitle || "Untitled Project";
    const instructions = project?.instructions || "No instructions provided.";
    const numResources = project?.resources?.length || 0;
    const numGroups = groups?.length || 0;
    const [dueDateValid, setDueDateValid] = useState(dueDateState>=currentDate);
    const [critPtsValid, setCritPtsValid] = useState(true);
    //total is worked out from the list every time so it never falls behind
    //const totalPoints = critList.reduce((sum, c) => sum + (Number(c.points) || 0), 0);
    const [test, setTest] = useState(null);
    const [isDraftSaved, setIsDraftSaved] = useState(false);
    const [saveMessage, setSaveMessage] = useState(false);

    //the summary stays off until the rubric is complete
    const hasBlankDescription = critList.some((c) => !c.description.trim());
    const canContinue = critList.length > 0 && !hasBlankDescription && (totalPoints > 0 && totalPoints !== null) && dueDateValid && critPtsValid;

    const [dueDateFormatted, setDueDateFormatted]= useState(dueDateState.toLocaleString());
    //const dueDateInputFormat = useState(dueDateState.toISOString().slice(0,16));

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

    const handlePointsChange = (id, value) => {
        setCritList(critList.map((c) => c.id === id ? {...c, points: cleanPoints(value)} : c));
        handleTotalPointsChange();
    }

    const handleDescriptionChange = (id, newDescription) => {
        setCritList(critList.map((c) => c.id === id ? {...c, description: newDescription} : c));
        handleTotalPointsChange();
    }

    const handleTotalPointsChange = () => {
        const total = critList.reduce((sum, c)=>sum + Number(c.points || 0), 0);
        setTotalPoints(total);
        setCritPtsValid(allCritPtsValid());

    }

    const handleDueDateChange = (newDueDate) =>{
        setDueDate(new Date (Date.parse(newDueDate)));
        setDueDateValid ((!isNaN(Date.parse(newDueDate))) && (dueDateState.toISOString() >= currentDate.toISOString()));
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

    const handleSaveDraft = () => {
        onSaveDraft?.(critList, dueDateState);
        setIsDraftSaved(true);
        setSaveMessage(true);

        setTimeout(()=>{
            setSaveMessage(false);
        }, 3000);
    }

    return (
        <div className="sandbox-rubric"
            onMouseMove = {()=>{
                handleTotalPointsChange();
                handleDueDateChange(dueDateState);
            }}
            onKeyDown = {()=>{
                handleTotalPointsChange();
                handleDueDateChange(dueDateState);
            }}
            onHover = {()=>{
                handleTotalPointsChange();
                handleDueDateChange(dueDateState);
            }}>
            {saveMessage && (
                <div className="sandbox-toast" role="status" aria-live="polite">
                <span className="sandbox-toast-icon">
                    <span>✓</span>
                </span>

                <div className="sandbox-toast-content">
                    <strong>Draft saved successfully!</strong>
                    <small>Your rubric changes have been saved.</small>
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
            <div className="sandbox-rubric-header">
                <div className="sandbox-rubric-title-row">
                    <h1 className="sandbox-rubric-title">Project Rubric</h1>
                    {isDraftSaved && (
                        <span className="sandbox-draft-status">Draft</span>
                    )}
                </div>
                <button
                    type="button"
                    className="sandbox-rubric-draft-button"
                    onClick={()=>handleSaveDraft()}
                >
                    Save Draft
                </button>
            </div>
            <div className="sandbox-rubric-content">
                <div className="sandbox-rubric-criteria">
                    <h2 className="sandbox-rubric-criteria-title">Criteria</h2>
                    <div className="sandbox-rubric-due-header">
                        <label>Due:  
                            <input
                                type="datetime-local"
                                className="sandbox-rubric-due-date"
                                //placeholder={dueDateFormatted}
                                value= { !isNaN(dueDateState)?dueDateState.toISOString().slice(0,16) : ""}
                                onChange={(e) => {handleDueDateChange(e.target.value); setTest(e.target.value);}}
                                onClick={(e) => {handleDueDateChange(e.target.value); setTest(e.target.value);}}
                                onKeyDown={(e) => {handleDueDateChange(e.target.value); setTest(e.target.value);}}
                                onKeyUp={(e) => {handleDueDateChange(e.target.value); setTest(e.target.value);}}
                                onMouseMove={(e) => {handleDueDateChange(e.target.value); setTest(e.target.value);}}
                                onFocus={(e) => {handleDueDateChange(e.target.value); setTest(e.target.value);}}
                                onHover={(e) => {handleDueDateChange(e.target.value); setTest(e.target.value);}}
                            />
                        </label>
                    </div>
                    {false && 
                    <div>
                        <p>Value of test: {Date.parse((test))}</p>
                        <p>Date Value of Test: {new Date (test).toLocaleString()}</p>
                        <p>ISODate of Test: {new Date (test).toISOString()}</p>
                        <p>dueDateState Value: {dueDateState.toLocaleString()}</p>
                        <p>dueDateValid Value: {dueDateValid}</p>
                    </div>}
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
                                className={`sandbox-rubric-description${
                                    !criterion.description.trim() ? ' sandbox-rubric-description--missing' : ''
                                }`}
                                value={criterion.description}
                                onChange={(e) => handleDescriptionChange(criterion.id, e.target.value)}
                            />
                            <input
                                type="number"
                                min="0"
                                className="sandbox-rubric-points"
                                value={criterion.points}
                                onKeyDown={(e) => {
                                    if (['e', 'E', '+', '-', '.'].includes(e.key)) e.preventDefault();
                                }}
                                onChange={(e) => {
                                    //rewrite the box right away so 025 shows as 25
                                    const cleaned = cleanPoints(e.target.value);
                                    e.target.value = cleaned === '' ? '' : String(cleaned);
                                    handlePointsChange(criterion.id, cleaned);
                                }}
                                aria-label={`Points for ${criterion.description}`}
                            />
                            <button
                                className="sandbox-rubric-remove"
                                onClick={() => handleRemove(criterion.id)}
                                aria-label={`Remove ${criterion.description}`}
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

                {/*tells the user why the summary button is off*/}
                {!canContinue && (
                    <div className="sandbox-rubric-validation" role="alert">
                        <strong>Before you continue</strong>
                        <ul>
                            {critList.length === 0 && <li>Add at least one criterion.</li>}
                            {hasBlankDescription && <li>Every criterion needs a description.</li>}
                            {critList.length > 0 && totalPoints === 0 && (
                                <li>The total points must be more than 0.</li>
                            )}
                            {!dueDateValid && <li>Due date must be a valid future date.</li>}
                            {!critPtsValid && <li>One or more criteria do not have a valid point value. Points must be greater than 0.</li>}
                        </ul>
                    </div>
                )}
                
                <div className="sandbox-rubric-navigation">
                    <button className="sandbox-rubric-back" onClick={() => onPrevious&&onPrevious()}>
                        Return to Group Management
                    </button>
                    <button
                        className="sandbox-rubric-next"
                        disabled={!canContinue}
                        onClick={() => canContinue && setShowConfirmationModal(true)}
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
                            <button 
                                className = "sandbox-rubric-confirmation-edit"
                                onClick = {()=>{onSetup()}}>
                                    Edit
                            </button>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Due Date:</h3>
                            <p className="sandbox-rubric-confirmation-value">{dueDateFormatted}</p>
                            <button 
                                className = "sandbox-rubric-confirmation-edit"
                                onClick = {()=>{setShowConfirmationModal(false)}}>
                                    Edit
                            </button>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Instructions:</h3>
                            <p className="sandbox-rubric-confirmation-value">{instructions}</p>
                            <button 
                                className = "sandbox-rubric-confirmation-edit"
                                onClick = {()=>{onSetup()}}>
                                    Edit
                            </button>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Resources:</h3>
                            <p className="sandbox-rubric-confirmation-value">{numResources} attached resources.</p>
                            <button 
                                className = "sandbox-rubric-confirmation-edit"
                                onClick = {()=>{onSetup()}}>
                                    Edit
                            </button>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Groups:</h3>
                            <p className="sandbox-rubric-confirmation-value">{numGroups} groups.</p>
                            <button 
                                className = "sandbox-rubric-confirmation-edit"
                                onClick = {()=>{onPrevious()}}>
                                    Edit
                            </button>
                        </div>
                        <div className="sandbox-rubric-confirmation-summary">
                            <h3 className="sandbox-rubric-confirmation-label">Rubric:</h3>
                            <p className="sandbox-rubric-confirmation-value">{critList.length} criteria, worth {totalPoints} points.</p>
                            <button 
                                className = "sandbox-rubric-confirmation-edit"
                                onClick = {()=>{setShowConfirmationModal(false)}}>
                                    Edit
                            </button>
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
                                onNext && onNext(critList, dueDateState.toISOString());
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