import { courses, sectionsByPath } from "../data/navigation";
import { learningPaths } from "../data/learningPaths";
import { useLearner } from "./LearnerContext";
import { useLeaderboard } from "./leaderboard";

function findTopic(path: string) {
  for (const sectionList of Object.values(sectionsByPath)) {
    for (const section of sectionList) {
      const match = section.items.find((item) => item.path === path);
      if (match) return match.label;
    }
  }
  return path;
}

function currentStreak(activeDays: string[]): number {
  const daySet = new Set(activeDays);
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  let cursor = daySet.has(today) ? today : yesterday;
  if (!daySet.has(cursor)) return 0;
  let streak = 0;
  while (daySet.has(cursor)) {
    streak += 1;
    cursor = new Date(Date.parse(`${cursor}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);
  }
  return streak;
}

function downloadPortfolio(data: ReturnType<typeof useLearner>["data"]) {
  const exportData = {
    exportedAt: new Date().toISOString(),
    completedTopics: data.completedTopics.map((path) => ({ path, title: findTopic(path) })),
    projects: data.projects,
    quizAttempts: data.quizAttempts,
    quizCorrect: data.quizCorrect,
  };
  const file = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "no-learning-portfolio.json";
  link.click();
  URL.revokeObjectURL(url);
}

export default function LearnerDashboard({ onNavigate }: { onNavigate: (path: string) => void }) {
  const learner = useLearner();
  const { data } = learner;
  const board = useLeaderboard();
  const allTopicPaths = [...new Set(Object.values(sectionsByPath).flatMap((sections) => sections.flatMap((section) => section.items.map((item) => item.path))))];
  const completed = data.completedTopics.filter((path) => allTopicPaths.includes(`/${path}`)).length;
  const progress = allTopicPaths.length ? Math.round((completed / allTopicPaths.length) * 100) : 0;
  const streak = currentStreak(data.activeDays);
  const dueReviewTopics = data.reviewTopics.filter((path) => !data.reviewDueAt?.[path] || Date.parse(data.reviewDueAt[path]) <= Date.now());
  const scheduledReviewCount = data.reviewTopics.length - dueReviewTopics.length;
  const lastTopic = data.lastVisitedTopic ? findTopic(`/${data.lastVisitedTopic}`) : "";
  const activePathCount = learningPaths.filter((path) => path.steps.some((step) => data.completedTopics.includes(step.path.slice(1)))).length;
  const earnedBadges = [
    { title: "First step", earned: completed >= 1 },
    { title: "Five lessons", earned: completed >= 5 },
    { title: "Pathfinder", earned: activePathCount >= 1 },
    { title: "Quiz builder", earned: data.quizAttempts >= 3 && data.quizCorrect >= 6 },
    { title: "Project maker", earned: data.projects.length >= 1 },
    { title: "Five-day streak", earned: streak >= 5 },
  ];

  const shareProject = async (project: (typeof data.projects)[number]) => {
    const text = `${project.title}\n${project.reflection}`;
    if (navigator.share) {
      await navigator.share({ title: project.title, text });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
  };

  return (
    <section className="learner-dashboard" aria-labelledby="learner-dashboard-title">
      <div className="dashboard-header">
        <div>
          <span className="learning-kicker">YOUR LEARNING DESK</span>
          <h2 id="learner-dashboard-title">Keep your momentum</h2>
          <p>Progress is saved on this device.</p>
        </div>
        <div className="dashboard-metrics">
          <div><strong>{progress}%</strong><span>course catalog</span></div>
          <div><strong>{streak}</strong><span>day streak</span></div>
          <div><strong>{data.projects.length}</strong><span>projects</span></div>
        </div>
      </div>

      <div className="dashboard-progress-track" role="progressbar" aria-label="Course catalog completion" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="dashboard-continue-row">
        <div>
          <span className="learning-kicker">PICK UP WHERE YOU LEFT OFF</span>
          <strong>{lastTopic || "Choose a path to begin"}</strong>
        </div>
        {data.lastVisitedTopic ? (
          <button type="button" className="learning-primary-button" onClick={() => onNavigate(`/${data.lastVisitedTopic}`)}>Continue learning</button>
        ) : (
          <span className="dashboard-hint">Your recent lesson will appear here.</span>
        )}
      </div>

      <div className="dashboard-board-row arena-status-banner">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xl shrink-0">
            {board.you.rank === 1 ? "👑" : board.you.rank <= 3 ? "🏆" : "⚔️"}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="learning-kicker text-emerald-400">SKILLBASE ARENA LEAGUE</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-neutral-800 text-white uppercase border border-neutral-700">
                {board.standing.division} · Lv {board.standing.level}
              </span>
            </div>
            <strong className="text-white text-base block mt-0.5">
              {board.you.rank === 1 ? "♛ World Rank #1 Apex Grandmaster" : `Rank #${board.you.rank} of ${board.total} Worldwide`} · {board.you.score} XP
            </strong>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className="learning-primary-button !bg-white !text-black hover:!bg-neutral-200" onClick={() => onNavigate("/leaderboard")}>
            Enter Arena League →
          </button>
        </div>
      </div>

      <div className="learning-section-heading">
        <div><span className="learning-kicker">CURATED ROUTES</span><h3>Learning paths</h3></div>
        <span>{learningPaths.length} paths</span>
      </div>
      <div className="learning-path-grid">
        {learningPaths.map((path) => {
          const pathCompleted = path.steps.filter((step) => data.completedTopics.includes(step.path.slice(1))).length;
          const pathProgress = Math.round((pathCompleted / path.steps.length) * 100);
          const nextStep = path.steps.find((step) => !data.completedTopics.includes(step.path.slice(1))) || path.steps[0];
          const courseId = nextStep.path.split("/")[1];
          const course = courses.find((item) => item.id === courseId);
          return (
            <article className="learning-path-card" key={path.id}>
              <div className="learning-path-meta"><span>{path.level}</span><span>{path.duration}</span></div>
              <h4>{path.title}</h4>
              <p>{path.description}</p>
              <div className="learning-path-progress"><span style={{ width: `${pathProgress}%` }} /></div>
              <div className="learning-path-footer"><span>{pathCompleted}/{path.steps.length} steps</span><button type="button" onClick={() => onNavigate(nextStep.path)}>{pathProgress ? "Continue" : `Start ${course?.label || "path"}`} →</button></div>
            </article>
          );
        })}
      </div>

      <div className="dashboard-lower-grid">
        <section className="dashboard-list-section" aria-labelledby="review-list-title">
          <div className="learning-section-heading"><div><span className="learning-kicker">SPACED PRACTICE</span><h3 id="review-list-title">Review queue</h3></div><span>{dueReviewTopics.length} due</span></div>
          {dueReviewTopics.length ? (
            <ul className="dashboard-link-list">
              {dueReviewTopics.slice(0, 5).map((path) => <li key={path}><button type="button" onClick={() => onNavigate(`/${path}`)}>{findTopic(`/${path}`)}<span>Review →</span></button></li>)}
            </ul>
          ) : <p className="dashboard-empty">{scheduledReviewCount ? `${scheduledReviewCount} lesson${scheduledReviewCount === 1 ? " is" : "s are"} scheduled for a later review.` : "Missed quiz answers will return here for another practice round."}</p>}

          <div className="learning-section-heading bookmark-heading"><div><span className="learning-kicker">SAVED FOR LATER</span><h3>Bookmarks</h3></div><span>{data.bookmarkedTopics.length} saved</span></div>
          {data.bookmarkedTopics.length ? (
            <ul className="dashboard-link-list">
              {data.bookmarkedTopics.slice(0, 5).map((path) => <li key={path}><button type="button" onClick={() => onNavigate(`/${path}`)}>{findTopic(`/${path}`)}<span>Open →</span></button></li>)}
            </ul>
          ) : <p className="dashboard-empty">Bookmark a lesson to keep it close.</p>}
        </section>

        <section className="dashboard-list-section" aria-labelledby="achievement-title">
          <div className="learning-section-heading"><div><span className="learning-kicker">MILESTONES</span><h3 id="achievement-title">Achievements</h3></div><span>{earnedBadges.filter((badge) => badge.earned).length}/{earnedBadges.length} earned</span></div>
          <div className="achievement-grid">
            {earnedBadges.map((badge) => <div className={badge.earned ? "achievement-badge is-earned" : "achievement-badge"} key={badge.title}><span aria-hidden="true">{badge.earned ? "✦" : "·"}</span>{badge.title}</div>)}
          </div>
          <div className="portfolio-heading"><div><span className="learning-kicker">YOUR WORK</span><h3>Project portfolio</h3></div><button type="button" className="learning-secondary-button" onClick={() => downloadPortfolio(data)} disabled={!data.projects.length && !completed}>Export</button></div>
          {data.projects.length ? (
            <ul className="portfolio-project-list">
              {data.projects.slice(0, 4).map((project) => <li key={project.id}><strong>{project.title}</strong><p>{project.reflection}</p><div><button type="button" onClick={() => void shareProject(project)}>Share</button><button type="button" onClick={() => learner.removeProject(project.id)}>Remove</button></div></li>)}
            </ul>
          ) : <p className="dashboard-empty">Complete a mini project to start your private portfolio. Export it whenever you are ready to share.</p>}
        </section>
      </div>
      <p className="dashboard-privacy-note">Your learning record and projects stay in this browser until you export or clear them.</p>
    </section>
  );
}