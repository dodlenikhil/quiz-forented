import { useState } from "react";

import Quiz from "./components/Quiz";

import "./App.css";

function App() {

    const [email, setEmail] = useState("");

    const [topic, setTopic] = useState("");

    const [startQuiz, setStartQuiz] = useState(false);

    const handleStart = () => {

        if (!email || !topic) {

            alert("Please enter email and select topic");

            return;
        }

        setStartQuiz(true);
    };

    return (

        <div>

            {!startQuiz ? (

                <div className="home-container">

                    <div className="home-card">

                        <div className="quiz-icon">
                            🧠
                        </div>

                        <h1 className="home-title">
                            Quiz App
                        </h1>

                        <p className="home-subtitle">
                            Test your knowledge and improve your skills
                        </p>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="input-field"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                        <select
                            className="input-field"
                            value={topic}
                            onChange={(e) =>
                                setTopic(e.target.value)
                            }
                        >

                            <option value="">
                                Select Topic
                            </option>

                            <option value="Java">
                                Java
                            </option>

                            <option value="SQL">
                                SQL
                            </option>

                            <option value="JavaScript">
                                JavaScript
                            </option>

                        </select>

                        <button
                            className="start-btn"
                            onClick={handleStart}
                        >
                            Start Quiz
                        </button>

                    </div>

                </div>

            ) : (

                <Quiz topic={topic} />

            )}

        </div>
    );
}

export default App;