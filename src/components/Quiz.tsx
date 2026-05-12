import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { QuizQuestion } from "../types/flipflop";

type QuizProps = {
  questions: QuizQuestion[];
};

export function Quiz({ questions }: QuizProps) {
  const [answers, setAnswers] = useState<Array<number | null>>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () =>
      answers.reduce<number>(
        (total, answer, index) => total + (answer === questions[index].correctIndex ? 1 : 0),
        0
      ),
    [answers, questions]
  );

  function reset() {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
  }

  return (
    <section className="quiz-panel">
      <div className="quiz-header">
        <div>
          <p className="eyebrow">Quiz final</p>
          <h2>Teste sua leitura de diagramas</h2>
          <p>Responda as questoes e depois revise somente o que errou.</p>
        </div>
        {submitted ? (
          <div className="score-box">
            <strong>
              {score}/{questions.length}
            </strong>
            <span>pontos</span>
          </div>
        ) : null}
      </div>

      <div className="question-list">
        {questions.map((question, questionIndex) => {
          const selected = answers[questionIndex];
          const isCorrect = selected === question.correctIndex;

          return (
            <article className="question-card" key={question.id}>
              <div className="question-title">
                <span>{questionIndex + 1}</span>
                <h3>{question.question}</h3>
              </div>
              <div className="option-list">
                {question.options.map((option, optionIndex) => (
                  <label
                    className={`option-item ${
                      submitted && optionIndex === question.correctIndex ? "correct" : ""
                    } ${submitted && selected === optionIndex && !isCorrect ? "incorrect" : ""}`}
                    key={option}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      checked={selected === optionIndex}
                      onChange={() => {
                        const next = [...answers];
                        next[questionIndex] = optionIndex;
                        setAnswers(next);
                        setSubmitted(false);
                      }}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              {submitted && !isCorrect ? (
                <div className="review-box">
                  <XCircle aria-hidden="true" size={18} />
                  <p>{question.explanation}</p>
                </div>
              ) : null}
              {submitted && isCorrect ? (
                <div className="review-box success">
                  <CheckCircle2 aria-hidden="true" size={18} />
                  <p>{question.explanation}</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <div className="button-row sticky-actions">
        <button className="primary-button" type="button" onClick={() => setSubmitted(true)}>
          <CheckCircle2 aria-hidden="true" size={18} />
          Ver pontuacao
        </button>
        <button className="ghost-button" type="button" onClick={reset}>
          <RotateCcw aria-hidden="true" size={18} />
          Reiniciar
        </button>
      </div>
    </section>
  );
}
