/* ================================================
    HELP CENTER COMPONENT
 ================================================== */
import "./HelpPage.css";

//Help center component provides basic instructions for professors to learn how to use the app features, look through FAQ, and contact tech support if needed. 
function HelpPage() {
    return (
        <div className="help-page">
            <div className="help-page-header">
                <h2>Help Center</h2>

                <p>Welcome to the Help Center. We've provided some basic steps to help you get started with our features.</p>
            </div>

            <div className="feature-instructions">
                {/* Instructions for locking assessment materials */}
                <h3>How to Lock Assessment Materials</h3>

                <ol>
                    <li>Click on Lock Assessments from the sidebar on the home page.</li>
                    <li>Choose the assessment you would like to lock materials for.</li>
                    <li>Click on the lock icon to lock or unlock materials as needed.</li>
                    <li>Click on add material to upload new materials from your device or add existing materials.</li>
                    <li>Save your draft for later or click preview to see how it will look to students.</li>
                    <li>Click confirm and publish to lock the desired materials for the assessment.</li>
                </ol>
            </div>
                
            <div className="feature-instructions">
                {/* Instructions for creating adaptive assessments */}
                <h3>How to Create Adaptive Assessments</h3>

                <ol>
                    <li>Click on Adaptive Assessments from the sidebar on the home page.</li>
                    <li>Choose the assessment you would like to create based on your courses.</li>
                    <li>Edit and delete existing questions as needed using the pencil and trash icons next to each question.</li>
                    <li>If you would like to add a new question, click on add question to either type out a question or upload a file.</li>
                    <li>Save your draft for later or click preview to see how it will look to students.</li>
                    <li>Click publish to make the assessment available to students.</li>
                </ol>
            </div>

            <div className="feature-instructions">
                {/* Instructions for using the sandbox */}
                <h3>How to Use Sandbox</h3>

                <ol>
                    <li>Click on Sandbox from the sidebar on the home page.</li>
                    <li>Click Open Template for group projects to try creating a group project.</li>
                    <li>Feel free to edit the group title, instructions, and basic information in your own words.</li>
                    <li>Adjust the group members using remove and add buttons next to each group.</li>
                    <li>Adjust the rubric by typing in the criteria and points and select a date from the due section.</li>
                    <li>Save your draft for later or click preview to see how it will look to students.</li>
                    <li>Once you finish the last step, click next to finish exploring the template without publishing.</li>
                </ol>
            </div>

            {/* FAQ section answers frequently asked questions about the main app features and any limitations */}
            <div className="faq-section">
                <h3>Frequently Asked Questions</h3>

                <details className="faq-dropdown">
                    <summary>How can I add more materials to lock in an assessment?</summary>
                    <p>Click on the "Add Material" button at the top right of the exam materials section to upload new materials or add existing materials.</p>
                </details>

                <details className="faq-dropdown">
                    <summary>What does Sandbox do?</summary>
                    <p>Sandbox allows you to learn how to create more specific, complex assignments for students using templates without the pressure to publish.</p>
                </details>

                <details className="faq-dropdown">
                    <summary>Can I create adaptive assessments for all of my courses?</summary>
                    <p>Yes, adaptive assessments are available for all courses since they allow you to upload additional materials and edit the assessment content.</p>
                </details>
            </div>

            {/* Contact us button gives the user a sample tech support email to contact if they still need further assistance */}
            <button
                type="button"
                className="contact-us-button"
                onClick={() => alert("Tech Support Email: support@edtechlevelup@gmail.com")}
            >
                Contact Us
            </button>
        </div>
    );
}
export default HelpPage;