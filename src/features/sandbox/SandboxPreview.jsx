import {useEffect, useState} from 'react';
import './SandboxPreview.css'; 

function SandboxPreview({project, groups, dueDate, onPrevious, onExport, onDraft}) {
    const [projectName, setProjectName] = useState(project?.name || '');
    const [projectDesc, setProjectDesc] = useState(project?.description || '');
    const [dueDateState, setDueDate] = useState(dueDate || new Date());
    const [rubric, setRubric] = useState(project?.rubric || []);
    const [uploadedFiles, setUploadedFiles] = useState(project?.files || []);

    return(
        <div className="sandbox-preview">
            <h2 className="sandbox-preview-title">Project Preview</h2>
            <h3 className="sandbox-preview-subtitle">Review project details before saving</h3>
            <div className="project-info">
                <div className="project-detail-box">
                    <div className="detail-label">Name:</div>
                    <p>{projectName}</p>
                </div>
                <div className="project-detail-box">
                    <div className="detail-label">Instructions:</div>
                    <p>{projectDesc}</p>
                </div>
                <div className="project-detail-box">
                    <div className="detail-label">Resources:</div>
                    <p>{uploadedFiles.length} files</p>
                </div>
                <div className="project-detail-box">
                    <div className="detail-label">Groups:</div>
                    <p>{groups.length} groups</p>
                </div>
                <div className="project-detail-box">
                    <div className="detail-label">Rubric:</div>
                    <p>{rubric.length} criteria</p>
                </div>
                <div className="project-detail-box">
                    <div className="detail-label">Due Date:</div>
                    <p>{dueDateState.toDateString()}</p>
                </div>
            </div>
            <div className = "sandbox-preview-footer">
                <button className = "sandbox-preview-back-button" onClick={onPrevious && onPrevious()}>Back</button>
                <button className = "sandbox-preview-draft-button" onClick={onDraft && onDraft()}>Save Draft</button>
                <button className = "sandbox-preview-export-button" onClick={onExport && onExport()}>Export</button>
            </div>
        </div>
    )

}
export default SandboxPreview;