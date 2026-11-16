import './SandboxDashboard.css';
/*Sandbox Dashboard feature allows users to try out and experimenting with new features, we use the example of a group project*/

/*Sandbox Dashboard function uses onSelectTemplate and allows users to try out a template*/
function SandboxDashboard({ onSelectTemplate }) {
        /*this message appears for the tool tip texts consistently for all templates*/
        const tooltipText = "Templates allows users to experiment with new features and use templates for the more complex tasks";
    return (
        <div className="sandbox-dashboard">

            <div
                /*Header for Sandbox page*/
                className="page-header"> 
                <h1>Sandbox Setup</h1>  
            </div>

            <div 
                /*Content of Sandbox page with the 3 templates*/
                className="dashboard-content">
                <h2>Sandbox Dashboard</h2>
                <p>Experiment and customize the templates below to learn how to use them before publishing.</p>

                <hr />

                <div
                    /*The templates: group project, open note, and quiz.*/
                    className="template-card"
                >
                    <div 
                        /*sandbox header has the top section of the page with title and progress status */
                        className="template-header">
                        <h2>Sandbox Templates</h2>
                        <span className="user-status">Status: Open to Try</span>
                    </div>

                    <h4 className="template-name">Group Projects</h4>

                    <div
                        /*Template button leads professors to each type of template to learn how to use the feature*/
                        className="template-content"
                    >
                        <button
                            type="button"
                            className="create-template-button"
                            onClick={() => onSelectTemplate("Group Projects")}
                        >
                            Open Template
                        </button>

                        <div 
                            /*tooltip has aria accessibility and this provides explanation to user*/
                            className="template-info-section">
                            <button
                                type="button"
                                aria-label="Explains how template works"
                                aria-describedby="group-project-tooltip"
                            >
                                <span aria-hidden="true">ⓘ</span>
                            </button>

                            <p id="group-project-tooltip" role="tooltip">
                                {tooltipText}
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    /*The templates: group project, open note, and quiz.*/
                    className="template-card"
                >
                    <div className="template-header">
                        <h2>Template</h2>
                        <span className="user-status user-status--locked">Status: Locked</span>
                    </div>

                    <h4 className="template-name">Open Notes</h4>

                    <div
                        /*Exam button leads professors to lockdown settings to see what is locked/unlocked for students*/
                        className="template-content"
                    >
                         <button
                            type="button"
                            className="create-template-button create-template-button--locked"
                            disabled
                            aria-disabled="true"
                            title="This template is locked"
                        >
                            🔒 Locked
                        </button>
                        
                        <div 
                             /*tooltip has aria accessibility and this provides explanation to user*/
                            className="template-info-section">
                            <button
                                type="button"
                                aria-label="Explains how templates works"
                                aria-describedby="open-note-tooltip"
                            >
                                <span aria-hidden="true">ⓘ</span>
                            </button>

                            <p id="open-note-tooltip" role="tooltip">
                                {tooltipText}
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    /*The templates: group project, open note, and quiz.*/
                    className="template-card"
                >
                    <div className="template-header">
                        <h2>Template</h2>
                     <span className="user-status user-status--locked">Status: Locked</span>
                    </div>

                    <h4 className="template-name">Group Quiz</h4>

                    <div
                        /*Exam button leads professors to lockdown settings to see what is locked/unlocked for students*/
                        className="template-content"
                    >
                         <button
                            type="button"
                            className="create-template-button create-template-button--locked"
                            disabled
                            aria-disabled="true"
                            title="This template is locked"
                        >
                            🔒 Locked
                        </button>

                        <div 
                             /*tooltip has aria accessibility and this provides explanation to user*/
                            className="template-info-section">
                            <button
                                type="button"
                                aria-label="Explains how templates works"
                                aria-describedby="group-tooltip"
                            >
                                <span aria-hidden="true">ⓘ</span>
                            </button>

                            <p id="group-tooltip" role="tooltip">
                                {tooltipText}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SandboxDashboard;