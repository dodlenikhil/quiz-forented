import { useEffect, useState } from "react";
import API from "../service/api";
import "./Quiz.css";
function Quiz({ topic }) {

    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [score, setScore] = useState(null);
    const [timeLeft, setTimeLeft] = useState(10);
    const [selectedAnswer, setSelectedAnswer] = useState("");

    // FETCH QUESTIONS
    useEffect(() => {

        API.get(`/quiz/${topic}`)
            .then((res) => {

                setQuestions(res.data);

            })
            .catch((err) => {

                console.log(err);

            });

    }, [topic]);

    // SUBMIT QUIZ
    const submitQuiz = async () => {

        try {

            const response = await API.post(
                "/quiz/submit",
                answers
            );

            setScore(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    // HANDLE NEXT
   const handleNext = () => {

    if (currentQuestion < questions.length - 1) {

        setCurrentQuestion((prev) => prev + 1);

        setSelectedAnswer("");

        setTimeLeft(10);

    } else {

        submitQuiz();
    }
};

    // HANDLE ANSWER
    const handleAnswer = (selectedAnswer) => {

    setSelectedAnswer(selectedAnswer);

    const question = questions[currentQuestion];

    const updatedAnswers = answers.filter(
        (a) => a.questionId !== question.id
    );

    updatedAnswers.push({
        questionId: question.id,
        selectedAnswer
    });

    setAnswers(updatedAnswers);
};

    // TIMER EFFECT
    useEffect(() => {

        if (questions.length === 0) return;

        if (score !== null) return;

        const timer = setInterval(() => {

            setTimeLeft((prev) => {

                if (prev === 1) {

                    setTimeout(() => {

                        handleNext();

                    }, 0);

                    return 10;
                }

                return prev - 1;
            });

        }, 1000);

        return () => clearInterval(timer);

    },);

    // LOADING
    if (questions.length === 0) {

    return <h2 className="loading">Loading...</h2>;
}

if (score !== null) {

    return (

        <div className="result-box">

            <h1>Quiz Completed 🎉</h1>

            <h2>
                Your Score: {score} / {questions.length}
            </h2>

        </div>
    );
}

const q = questions[currentQuestion];

return (

    <div className="quiz-container">

        <h1 className="quiz-title">
            {topic} Quiz
        </h1>

        <h3 className="question-count">
            Question {currentQuestion + 1} of {questions.length}
        </h3>

        <h2 className="question">
            {q.question}
        </h2>

        <h3 className="timer">
            ⏳ Time Left: {timeLeft} sec
        </h3>

        <div className="options">

           <button
    className={
        selectedAnswer === q.option1
        ? "option-btn selected"
        : "option-btn"
    }
    onClick={() => handleAnswer(q.option1)}
>
    {q.option1}
</button>

            <button
    className={
        selectedAnswer === q.option2
        ? "option-btn selected"
        : "option-btn"
    }
    onClick={() => handleAnswer(q.option2)}
>
    {q.option2}
</button>

            <button
    className={
        selectedAnswer === q.option3
        ? "option-btn selected"
        : "option-btn"
    }
    onClick={() => handleAnswer(q.option3)}
>
    {q.option3}
</button>

            <button
    className={
        selectedAnswer === q.option4
        ? "option-btn selected"
        : "option-btn"
    }
    onClick={() => handleAnswer(q.option4)}
>
    {q.option4}
</button>

        </div>

        <button
            className="next-btn"
            onClick={handleNext}
        >
            Next
        </button>

    </div>
);}

export default Quiz;