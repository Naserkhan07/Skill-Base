import { useState } from "react";
import { Reveal, Tilt3D } from "./Motion";

interface Snippet {
  id: string;
  lang: string;
  title: string;
  code: string;
  badge: string;
  badgeColor: string;
  outputType: "html" | "console" | "table";
  runResult: string | { [key: string]: string | number }[];
}

const snippets: Snippet[] = [
  {
    id: "html",
    lang: "HTML & CSS",
    title: "Interactive Dynamic Card",
    badge: "Web Core",
    badgeColor: "#ff5722",
    code: `<div class="card">
  <span class="badge">PRO</span>
  <h3>Master Web Dev</h3>
  <p>Learn semantic tags, CSS grid, & responsive design.</p>
  <button onclick="alert('Unlocked!')">Start Free 🚀</button>
</div>`,
    outputType: "html",
    runResult: `<div style="font-family:system-ui;padding:1.2rem;border-radius:12px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:white;box-shadow:0 10px 25px rgba(99,102,241,0.4)">
  <span style="display:inline-block;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,0.25);font-size:11px;font-weight:700;letter-spacing:1px;margin-bottom:8px">PRO PATHWAY</span>
  <h3 style="margin:0 0 6px;font-size:18px;font-weight:800">Master Modern Web</h3>
  <p style="margin:0 0 12px;font-size:13px;opacity:0.9">Zero-to-mastery in modern CSS, semantic HTML5, and accessible UI.</p>
  <span style="display:inline-block;padding:6px 14px;border-radius:6px;background:white;color:#4338ca;font-weight:700;font-size:12px">✨ Active Sandbox Preview</span>
</div>`,
  },
  {
    id: "js",
    lang: "JavaScript",
    title: "Reactive State Engine",
    badge: "Interactive",
    badgeColor: "#f7df1e",
    code: `const skills = ["React", "TypeScript", "Node.js"];
const learner = { name: "Alex", xp: 1420, streak: 7 };

const levelUp = (learner) => {
  return { ...learner, xp: learner.xp + 250, rank: "Architect" };
};

console.log("Ready:", levelUp(learner));`,
    outputType: "console",
    runResult: `[System]: Executing V8 JavaScript Engine...
> Object {
    name: "Alex",
    xp: 1670,
    streak: 8,
    rank: "Architect",
    status: "🔥 Level Up! +250 XP earned"
  }
> Execution time: 1.4ms (Success)`,
  },
  {
    id: "python",
    lang: "Python",
    title: "Data Intelligence & ML",
    badge: "AI & Data",
    badgeColor: "#3776ab",
    code: `import numpy as np

scores = np.array([92, 88, 96, 100, 85, 94])
stats = {
    "mean": np.mean(scores),
    "top_percentile": np.percentile(scores, 90),
    "status": "Ready for Deep Learning"
}
print(stats)`,
    outputType: "console",
    runResult: `[Python 3.12]: Initializing NumPy kernel...
{'mean': 92.5, 'top_percentile': 97.2, 'status': 'Ready for Deep Learning'}
Completed in 0.04s · 0 errors`,
  },
  {
    id: "sql",
    lang: "SQL",
    title: "Database Query Optimizer",
    badge: "Databases",
    badgeColor: "#00758f",
    code: `SELECT user_id, username, score, rank() OVER (ORDER BY score DESC) as rank
FROM leaderboard
WHERE completed_lessons >= 20
ORDER BY score DESC
LIMIT 3;`,
    outputType: "table",
    runResult: [
      { Rank: "🥇 #1", User: "sarah_code", Score: "12,450", Badges: "28" },
      { Rank: "🥈 #2", User: "dev_alex", Score: "11,890", Badges: "24" },
      { Rank: "🥉 #3", User: "kenji_web", Score: "11,100", Badges: "22" },
    ],
  },
];

export function InteractiveCodePlayground() {
  const [activeTab, setActiveTab] = useState(snippets[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = snippets.find((s) => s.id === activeTab) || snippets[0];

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setRunCount((c) => c + 1);
    }, 450);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="interactive-playground-section py-14 px-4 relative overflow-hidden bg-black text-white" id="playground">
      <div className="max-w-6xl mx-auto">
        <Reveal variant="zoom" className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-3 bg-neutral-900 text-neutral-300 border border-neutral-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Live Interactive Sandbox · Try Code Instantly
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            See the Code. <span className="text-white">Feel the Magic.</span>
          </h2>
          <p className="text-neutral-400 mt-2 max-w-xl mx-auto text-sm md:text-base">
            No installations, no terminal configuration. Edit, execute, and inspect results directly in your browser.
          </p>
        </Reveal>

        {/* Editor Container */}
        <Reveal delay={120} variant="rise">
          <Tilt3D max={6} glare={true} className="w-full">
            <div className="playground-window glow-border">
              {/* Window Header */}
              <div className="playground-header">
                <div className="flex items-center gap-2">
                  <span className="window-dot red" />
                  <span className="window-dot yellow" />
                  <span className="window-dot green" />
                  <span className="text-xs font-mono text-slate-400 ml-2 hidden sm:inline">
                    playground://interactive-compiler
                  </span>
                </div>

                {/* Language Tabs */}
                <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-900/80 border border-slate-700/60 overflow-x-auto">
                  {snippets.map((snip) => (
                    <button
                      key={snip.id}
                      onClick={() => setActiveTab(snip.id)}
                      className={`playground-tab ${activeTab === snip.id ? "is-active" : ""}`}
                    >
                      <span
                        className="w-2 h-2 rounded-full inline-block"
                        style={{ backgroundColor: snip.badgeColor }}
                      />
                      {snip.lang}
                    </button>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="playground-btn text-xs"
                    title="Copy code"
                  >
                    {copied ? "✓ Copied" : "Copy"}
                  </button>
                  <button
                    onClick={handleRun}
                    disabled={isRunning}
                    className="playground-run-btn"
                  >
                    {isRunning ? (
                      <span className="flex items-center gap-1.5">
                        <span className="spinner-mini" /> Running...
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        Run Code
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Window Body: 2 Columns */}
              <div className="playground-grid">
                {/* Code Editor Area */}
                <div className="playground-code-area">
                  <div className="playground-code-header">
                    <span className="text-xs font-mono text-slate-400">
                      main.{activeTab === "html" ? "html" : activeTab === "js" ? "js" : activeTab === "python" ? "py" : "sql"}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-[11px] font-bold"
                      style={{ backgroundColor: `${current.badgeColor}22`, color: current.badgeColor }}
                    >
                      {current.badge}
                    </span>
                  </div>
                  <pre className="playground-code font-mono text-sm leading-relaxed">
                    <code>
                      {current.code.split("\n").map((line, idx) => (
                        <div key={idx} className="code-line">
                          <span className="line-num">{idx + 1}</span>
                          <span className="line-text">{line}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>

                {/* Live Preview / Output Area */}
                <div className="playground-preview-area">
                  <div className="playground-preview-header">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                        {current.outputType === "html" ? "Live UI View" : "Terminal Console"}
                      </span>
                    </div>
                    {runCount > 0 && (
                      <span className="text-[11px] font-mono text-emerald-400">
                        ● Executed {runCount}×
                      </span>
                    )}
                  </div>

                  <div className="playground-output-container">
                    {current.outputType === "html" ? (
                      <div
                        className="html-render-box p-4"
                        dangerouslySetInnerHTML={{ __html: current.runResult as string }}
                      />
                    ) : current.outputType === "console" ? (
                      <div className="console-render-box font-mono text-xs">
                        <div className="text-slate-400 mb-1">$ execution-engine --verbose</div>
                        <div className="text-emerald-300 whitespace-pre-wrap">{current.runResult as string}</div>
                      </div>
                    ) : (
                      <div className="table-render-box overflow-x-auto">
                        <table className="w-full text-left text-xs font-mono">
                          <thead>
                            <tr className="border-b border-slate-700/80 text-indigo-300">
                              <th className="py-2 px-3">Rank</th>
                              <th className="py-2 px-3">User</th>
                              <th className="py-2 px-3">XP Score</th>
                              <th className="py-2 px-3">Badges</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(current.runResult as { [key: string]: string | number }[]).map((row, i) => (
                              <tr key={i} className="border-b border-slate-800/60 hover:bg-slate-800/40">
                                <td className="py-2 px-3 font-bold">{row.Rank}</td>
                                <td className="py-2 px-3 text-cyan-300">@{row.User}</td>
                                <td className="py-2 px-3 text-amber-300 font-bold">{row.Score}</td>
                                <td className="py-2 px-3 text-slate-300">{row.Badges}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Tilt3D>
        </Reveal>
      </div>
    </section>
  );
}
