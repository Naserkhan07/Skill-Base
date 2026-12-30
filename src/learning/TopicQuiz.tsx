import { useState } from "react";

interface TopicQuizProps {
  topic: string;
  course: string;
  onComplete: (score: number, total: number) => void;
}

export default function TopicQuiz({ topic, course, onComplete }: TopicQuizProps) {
  const questions = [
    {
      prompt: `What is the best first step when applying ${topic}?`,
      options: [
        "Identify the input, expected result, and constraints",
        "Choose the most complicated implementation available",
        "Skip validation until the feature is complete",
      ],
      answer: 0,
      explanation: "A clear input and expected result make the behavior easier to implement and verify.",
    },
    {
      prompt: `Which sequence is a useful way to reason about ${topic} in ${course}?`,
      options: [
        "Output, then input, then guess the processing",
        "Input → Processing → Output",
        "Formatting → release → assumptions",
      ],
      answer: 1,
      explanation: "Tracing input through processing to output gives you a checkable mental model.",
    },
    {
      prompt: `How should you check an implementation of ${topic}?`,
      options: [
        "Test only the example that already works",
        "Remove error handling to keep the code shorter",
        "Try a normal case, a boundary case, and invalid input",
      ],
      answer: 2,
      explanation: "Normal, boundary, and invalid cases reveal different classes of mistakes.",
    },
  ];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<number | null>(null);

  const submit = () => {
    const score = questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
    setResult(score);
    onComplete(score, questions.length);
  };

  return (
    <section className="learning-panel topic-quiz" aria-labelledby="quiz-title">
      <div className="learning-panel-heading">
        <div>
          <span className="learning-kicker">QUICK CHECK</span>
          <h2 id="quiz-title">Check your understanding</h2>
        </div>
        <span className="learning-count">{questions.length} questions</span>
      </div>
      <div className="quiz-questions">
        {questions.map((question, questionIndex) => (
          <fieldset className="quiz-question" key={question.prompt}>
            <legend>{questionIndex + 1}. {question.prompt}</legend>
            <div className="quiz-options">
              {question.options.map((option, optionIndex) => {
                const selected = answers[questionIndex] === optionIndex;
                const correct = result !== null && question.answer === optionIndex;
                const incorrect = result !== null && selected && !correct;
                return (
                  <button
                    className={`quiz-option${selected ? " is-selected" : ""}${correct ? " is-correct" : ""}${incorrect ? " is-incorrect" : ""}`}
                    type="button"
                    key={option}
                    aria-pressed={selected}
                    onClick={() => {
                      setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }));
                      setResult(null);
                    }}
                  >
                    <span className="quiz-option-indicator" aria-hidden="true" />
                    {option}
                  </button>
                );
              })}
            </div>
            {result !== null && (
              <p className="quiz-explanation">
                {answers[questionIndex] === question.answer ? "Correct. " : "Review: "}{question.explanation}
              </p>
            )}
          </fieldset>
        ))}
      </div>
      <div className="quiz-footer">
        <button
          type="button"
          className="learning-primary-button"
          onClick={submit}
          disabled={Object.keys(answers).length < questions.length}
        >
          {Object.keys(answers).length < questions.length
            ? `Check answers (${Object.keys(answers).length}/${questions.length})`
            : "Check answers ✓"}
        </button>
        {result !== null && (
          <button
            type="button"
            className="learning-secondary-button"
            onClick={() => {
              setAnswers({});
              setResult(null);
            }}
          >
            🔄 Retake Quiz
          </button>
        )}
        {result !== null && <strong className="quiz-score">Score: {result}/{questions.length} ({Math.round((result / questions.length) * 100)}%)</strong>}
      </div>
      {Object.keys(answers).length < questions.length && (
        <p className="text-[11px] text-slate-500 mt-2">
          💡 Select an option for each question above to check your score.
        </p>
      )}
    </section>
  );
}