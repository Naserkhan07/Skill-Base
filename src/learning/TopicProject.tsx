import { FormEvent, useState } from "react";

interface TopicProjectProps {
  topic: string;
  course: string;
  onSave: (reflection: string) => void;
}

export default function TopicProject({ topic, course, onSave }: TopicProjectProps) {
  const [reflection, setReflection] = useState("");
  const [saved, setSaved] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reflection.trim()) return;
    onSave(reflection.trim());
    setSaved(true);
    setReflection("");
  };

  return (
    <section className="learning-panel mini-project" aria-labelledby="mini-project-title">
      <div className="learning-panel-heading">
        <div>
          <span className="learning-kicker">MAKE IT YOURS</span>
          <h2 id="mini-project-title">Mini project: {topic}</h2>
          <p>Turn this idea into a small {course} deliverable. Save your plan to your local portfolio.</p>
        </div>
      </div>
      <div className="project-brief">
        <strong>Project brief</strong>
        <ol>
          <li>Choose a real task where {topic.toLowerCase()} is useful.</li>
          <li>Build the smallest working version and test an edge case.</li>
          <li>Write down what you learned and what you would improve next.</li>
        </ol>
      </div>
      <form className="project-form" onSubmit={submit}>
        <label htmlFor="project-reflection">Your plan or reflection</label>
        <textarea
          id="project-reflection"
          value={reflection}
          onChange={(event) => { setReflection(event.target.value); setSaved(false); }}
          placeholder={`What will you build with ${topic.toLowerCase()}?`}
          rows={3}
          required
        />
        <div className="quiz-footer">
          <button className="learning-primary-button" type="submit">Save to portfolio</button>
          {saved && <span className="saved-message" role="status">Saved on this device</span>}
        </div>
      </form>
    </section>
  );
}