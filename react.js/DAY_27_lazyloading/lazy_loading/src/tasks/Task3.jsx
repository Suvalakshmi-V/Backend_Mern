
import { useState, lazy, Suspense } from "react";

const Quiz = lazy(() => import("./Quiz"));

const Task3 = () => {

    const [startQuiz, setStartQuiz] = useState(false);

    return (

        <div>

            <h1 className="text-2xl font-bold mb-5">
                Lazy-Loaded Quiz
            </h1>

            {!startQuiz ? (

                <button
                    onClick={() => setStartQuiz(true)}
                    className="bg-gray-700 text-white px-5 py-2 rounded"
                >
                    Start Quiz
                </button>

            ) : (

                <Suspense fallback={<p>Loading quiz...</p>}>

                    <Quiz />

                </Suspense>

            )}

        </div>

    );

};

export default Task3;
