import { useState } from "react";
import  "./QuestionReorder.css";

function QuestionReorder({
    questions,
    visible
}){
    const [easyQuestions, setEasyQuestions] = useState(questions.filter(question => question.difficulty === "Easy"));
    const [mediumQuestions, setMediumQuestions] = useState(questions.filter(question => question.difficulty === "Medium"));
    const [hardQuestions, setHardQuestions] = useState(questions.filter(question => question.difficulty === "Hard"));

    if (!visible) return null;

    function orderQuestions (unorderedQuestions){
        return unorderedQuestions.sort((a, b) => a.id - b.id);
    }

    function closeModal(){
        visible = false;
    }

    function fullListIndexSort(){
        setEasyQuestions(orderQuestions(easyQuestions));
        setMediumQuestions(orderQuestions(mediumQuestions));
        setHardQuestions(orderQuestions(hardQuestions));
        while (easyQuestions[easyQuestions.length - 1].id>mediumQuestions[0].id) {
            let temp = easyQuestions[easyQuestions.length - 1].id;
            easyQuestions[easyQuestions.length - 1].id = mediumQuestions[0].id;
            mediumQuestions[0].id = temp;
        }
        while (easyQuestions[easyQuestions.length - 1].id>hardQuestions[0].id) {
            let temp = easyQuestions[easyQuestions.length - 1].id;
            easyQuestions[easyQuestions.length - 1].id = hardQuestions[0].id;
            hardQuestions[0].id = temp;
        }
        while (mediumQuestions[mediumQuestions.length - 1].id>hardQuestions[0].id) {
            let temp = mediumQuestions[mediumQuestions.length - 1].id;
            mediumQuestions[mediumQuestions.length - 1].id = hardQuestions[0].id;
            hardQuestions[0].id = temp;
        }
        setEasyQuestions(orderQuestions(easyQuestions));
        setMediumQuestions(orderQuestions(mediumQuestions));
        setHardQuestions(orderQuestions(hardQuestions));

    }
    
    function moveQuestionUp(difficulty, question){
        const questionIndex = difficulty.indexOf(question);
        if (questionIndex > 0) {
            const temp = difficulty[questionIndex].id;
            difficulty[questionIndex].id = difficulty[questionIndex - 1].id;
            difficulty[questionIndex - 1].id = temp;
        }
        orderQuestions(difficulty);
    }
    function moveQuestionDown(difficulty, question){
        const questionIndex = difficulty.indexOf(question);
        if (questionIndex < difficulty.length - 1) {
            const temp = difficulty[questionIndex].id;
            difficulty[questionIndex].id = difficulty[questionIndex + 1].id;
            difficulty[questionIndex + 1].id = temp;
        }
        orderQuestions(difficulty);
    }

    fullListIndexSort();


    return (
        <div className="question-reorder-modal">
            <div className="question-reorder-header">
                <div className="question-reorder-header-left">↑↓</div>
                <h2>Reorder Questions</h2>
            </div>
            <div className="question-reorder-questions"> 
                <p>Drag and drop questions to reorder them within each difficulty level.</p>
                <div className="question-reorder-easy">
                    <h3 className="question-reorder-easy-header">Easy</h3>
                    {easyQuestions.map(question => (
                        <div key={question.id} className="question-reorder-item">
                            {question.question}
                            
                            <button 
                            className="question-reorder-up-button"
                            onClick={() => moveQuestionUp(easyQuestions, question)}>
                                ↑
                            </button>
                            <button
                            className="question-reorder-down-button"
                            onClick={() => moveQuestionDown(easyQuestions, question)}>
                                ↓
                            </button>
                        </div>
                    ))}
                </div>
                <div className="question-reorder-medium">
                    <h3 className="question-reorder-medium-header">Medium</h3>
                    {mediumQuestions.map(question => (
                        <div key={question.id} className="question-reorder-item">
                            {question.question}
                            <button 
                            className="question-reorder-up-button"
                            onClick={() => moveQuestionUp(mediumQuestions, question)}>
                                ↑
                            </button>
                            <button
                            className="question-reorder-down-button"
                            onClick={() => moveQuestionDown(mediumQuestions, question)}>
                                ↓
                            </button>
                        </div>
                    ))}
                </div>
                <div className="question-reorder-hard">
                    <h3 className = "question-reorder-hard-header">Hard</h3>
                    {hardQuestions.map(question => (
                        <div key={question.id} className="question-reorder-item">
                            {question.question}
                            <button 
                            className="question-reorder-up-button"
                            onClick={() => moveQuestionUp(hardQuestions, question)}>
                                ↑
                            </button>
                            <button
                            className="question-reorder-down-button"
                            onClick={() => moveQuestionDown(hardQuestions, question)}>
                                ↓
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            <div className="question-reorder-footer">
                <button className="question-reorder-save-button" onClick={closeModal}>
                    Save Order
                </button>
            </div>
        </div>
    )
}

