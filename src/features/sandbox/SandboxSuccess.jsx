
import "./SandboxSuccess.css";

/*Sandbox Success is the success page that lets users know they have successfully explored everything in a template.*/
/* function supports group project template and allows user to go back to the sandbox dashboard after completion*/
function SandboxSuccess ( {onReturnToDash, templateType="Group Projects"} )
{
    return (
        <div className = "sandbox-success">
                <div className = "sandbox-success-confirm"
                /*success indicated by check icon,success message*/
                    aria-hidden = "true">
                        ✓
                    </div>

                    <h1>Template Exploration Successful</h1>

                    <p className = "template-type">
                        {templateType}
                    </p>

                    <p className = "success-description">
                        You have successfully finished exploring the group projects template in sandbox. This experience will help you create your own materials in the future.
                    </p>

                    <button 
                    /*allows users to go back to sandbox dashboard*/
                        type = "button"
                        className = "return-button"
                        onClick = {() => onReturnToDash && onReturnToDash()}
                    >
                        Return to Dashboard
                    </button>
            </div>
    );
}

export default SandboxSuccess;