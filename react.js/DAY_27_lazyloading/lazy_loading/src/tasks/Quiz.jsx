
import { useState } from "react";

const questions = [
    {
        question: "Which hook is used to manage state?",
        options: ["useEffect", "useState", "useMemo", "useRef"],
        answer: "useState"
    },
    {
        question: "Which hook is used for side effects?",
        options: ["useState", "useMemo", "useEffect", "useContext"],
        answer: "useEffect"
    },
    {
        question: "Which hook shares global data?",
        options: ["useContext", "useRef", "useMemo", "useState"],
        answer: "useContext"
    },
    {
        question: "Which hook memorizes calculated values?",
        options: ["useEffect", "useMemo", "useRef", "useState"],
        answer: "useMemo"
    },
    {
        question: "Which function loads a component lazily?",
        options: ["useState", "Suspense", "React.lazy", "useEffect"],
        answer: "React.lazy"
    }
];

const Quiz = () => {

    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleAnswer = (index, answer) => {

        setSelectedAnswers((prev) => ({
            ...prev,
            [index]: answer
        }));

    };

    const handleSubmit = () => {

        setSubmitted(true);

    };

    const score = questions.filter(
        (item, index) => selectedAnswers[index] === item.answer
    ).length;

    const handleRestart = () => {

        setSelectedAnswers({});
        setSubmitted(false);

    };

    return (

        <div className="border rounded-lg p-5 space-y-5">

            <h2 className="text-xl font-bold">
                React Quiz
            </h2>

            {questions.map((item, index) => (

                <div key={index} className="border-b pb-4">

                    <h3 className="font-semibold mb-3">
                        {index + 1}. {item.question}
                    </h3>

                    <div className="grid grid-cols-2 gap-3">

                        {item.options.map((option) => (

                            <label
                                key={option}
                                className="flex items-center gap-2"
                            >

                                <input
                                    type="radio"
                                    name={`question-${index}`}
                                    value={option}
                                    disabled={submitted}
                                    checked={selectedAnswers[index] === option}
                                    onChange={() => handleAnswer(index, option)} />

                                {option}

                            </label>

                        ))}

                    </div>

                    {submitted && (

                        <p className="mt-2 text-sm">
                            Correct answer: {item.answer}
                        </p>

                    )}

                </div>

            ))}

            {submitted ? (

                <div className="space-y-3">

                    <h3 className="text-xl font-bold">
                        Your Score: {score} / {questions.length}
                    </h3>

                    <button
                        onClick={handleRestart}
                        className="bg-gray-700 text-white px-5 py-2 rounded"
                    >
                        Restart
                    </button>

                </div>

            ) : (

                <button
                    onClick={handleSubmit}
                    disabled={Object.keys(selectedAnswers).length !== questions.length}
                    className="bg-gray-700 text-white px-5 py-2 rounded disabled:opacity-40"
                >
                    Submit Quiz
                </button>

            )}

        </div>

    );

};

export default Quiz;
