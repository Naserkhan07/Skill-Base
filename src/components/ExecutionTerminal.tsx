import React, { useState, useEffect } from "react";
import { executeCode, ExecutionResult } from "../utils/executionEngine";
import { getTeacherProfile } from "../data/lessonDetails";

export interface ExecutionTerminalProps {
  courseId: string;
  courseLabel?: string;
  topicTitle?: string;
  examples: { heading: string; code: string; language?: string }[];
  accentColor?: string;
}

export default function ExecutionTerminal({
  courseId,
  courseLabel = "Course",
  topicTitle = "Topic",
  examples,
  accentColor = "#0ea5e9",
}: ExecutionTerminalProps) {
  const teacherProfile = getTeacherProfile(topicTitle, courseId);
  const [selectedExample, setSelectedExample] = useState(0);

  // If examples array is empty, provide starter from teacher profile
  const effectiveExamples =
    examples.length > 0
      ? examples
      : [{ heading: "Challenge Starter", code: teacherProfile.challengeStarter, language: courseId }];

  const currentExample = effectiveExamples[selectedExample] || effectiveExamples[0];
  const detectedLang = currentExample.language || courseId;

  const [code, setCode] = useState(currentExample.code);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"terminal" | "preview">("terminal");
  const [copied, setCopied] = useState(false);
  const [cmdInput, setCmdInput] = useState("");
  const [showHint, setShowHint] = useState(false);

  const isWebLanguage = ["html", "css", "xml"].includes(detectedLang.toLowerCase());

  // Update editor when switching examples
  useEffect(() => {
    setCode(currentExample.code);
    setResult(null);
    setCmdInput("");
  }, [selectedExample, currentExample.code]);

  // Execute Code
  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      const res = executeCode(code, detectedLang);
      setResult(res);
      setIsRunning(false);
      if (res.previewHtml) {
        setActiveTab("preview");
      } else {
        setActiveTab("terminal");
      }
    }, 180);
  };

  // Keyboard shortcut Ctrl+Enter or Cmd+Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleRun();
    }
  };

  // Quick Command Shell input runner
  const handleCmdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmdInput.trim()) return;

    setIsRunning(true);
    setTimeout(() => {
      const res = executeCode(cmdInput, detectedLang);
      setResult((prev) => {
        if (!prev) return res;
        return {
          ...res,
          output: `${prev.output}\n\n❯ ${cmdInput}\n${res.output}`,
        };
      });
      setCmdInput("");
      setIsRunning(false);
    }, 150);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode(currentExample.code);
    setResult(null);
  };

  const handleLoadChallenge = () => {
    setCode(teacherProfile.challengeStarter);
    setResult(null);
  };

  return (
    <section className="execution-terminal-station my-10 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 shadow-2xl">
      {/* ─── Teacher's Hands-On Mission Banner ──────────────────────────── */}
      <div className="challenge-banner px-6 py-4 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/80 border-b border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <span className="text-2xl p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 select-none">
              🎯
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  Hands-On Mission
                </span>
                <span className="text-xs text-slate-400">Try it yourself</span>
              </div>
              <p className="text-sm font-semibold text-white mt-1">
                {teacherProfile.challengeTask}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleLoadChallenge}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30 transition-all flex items-center gap-1.5"
              title="Load starter code for this mission"
            >
              <span>⚡</span> Load Mission Code
            </button>
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all flex items-center gap-1"
            >
              <span>💡</span> {showHint ? "Hide Hint" : "Hint"}
            </button>
          </div>
        </div>

        {/* Collapsible Teacher Hint */}
        {showHint && (
          <div className="mt-3 p-3 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2 animate-fadeIn">
            <span className="text-base select-none">💡</span>
            <div>
              <strong>Teacher's Hint:</strong> {teacherProfile.challengeHint}
            </div>
          </div>
        )}
      </div>

      {/* ─── Top Control Bar ────────────────────────────────────────────── */}
      <div className="terminal-header px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {/* macOS window dots */}
          <div className="flex items-center gap-1.5 mr-2" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>

          <span className="text-xs uppercase font-mono tracking-wider font-bold text-slate-300">
            {courseLabel} Terminal
          </span>
          <span
            className="text-[11px] px-2 py-0.5 rounded font-mono font-semibold"
            style={{
              backgroundColor: `${accentColor}18`,
              color: accentColor,
              border: `1px solid ${accentColor}35`,
            }}
          >
            {detectedLang.toUpperCase()} RUNTIME
          </span>
        </div>

        {/* Example Selector Tabs */}
        {effectiveExamples.length > 1 && (
          <div className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-lg border border-slate-800/80">
            {effectiveExamples.map((_ex, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedExample(i)}
                className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                  selectedExample === i
                    ? "bg-slate-800 text-white font-bold shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Ex {i + 1}
              </button>
            ))}
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-2.5 py-1 text-xs font-mono text-slate-400 hover:text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 rounded transition-colors"
            title="Copy code to clipboard"
          >
            {copied ? "✓ Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1 text-xs font-mono text-slate-400 hover:text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 rounded transition-colors"
            title="Reset code to default"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="px-4 py-1.5 text-xs font-mono font-bold text-white rounded-lg shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            }}
          >
            <span>{isRunning ? "⚙ Running..." : "▶ Run Code"}</span>
            <span className="text-[10px] opacity-75 font-normal hidden sm:inline">(Ctrl+↵)</span>
          </button>
        </div>
      </div>

      {/* ─── Terminal Body (2 Columns on large screens) ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-800/80">
        {/* Editor Area */}
        <div className="flex flex-col p-4 bg-slate-950/60">
          <div className="flex items-center justify-between pb-2 text-xs font-mono text-slate-400">
            <span>Editor: {currentExample.heading}</span>
            <span className="text-[11px] text-slate-400">Type freely & experiment</span>
          </div>

          <div className="relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              className="w-full h-full p-4 font-mono text-xs leading-relaxed text-emerald-300 bg-transparent resize-y focus:outline-none selection:bg-emerald-500/30 min-h-[260px]"
              aria-label={`Interactive ${detectedLang} Code Editor`}
              placeholder={`Write your ${detectedLang} code here...`}
            />
          </div>
        </div>

        {/* Output & Terminal Area */}
        <div className="flex flex-col p-4 bg-slate-950/90">
          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("terminal")}
                className={`px-3 py-1 text-xs font-mono rounded font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === "terminal"
                    ? "bg-slate-800 text-emerald-400 border border-slate-700"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <span>❯_</span> Live Terminal
              </button>

              {(isWebLanguage || result?.previewHtml) && (
                <button
                  type="button"
                  onClick={() => setActiveTab("preview")}
                  className={`px-3 py-1 text-xs font-mono rounded font-semibold transition-colors flex items-center gap-1.5 ${
                    activeTab === "preview"
                      ? "bg-slate-800 text-cyan-400 border border-slate-700"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span>👁</span> Rendered Preview
                </button>
              )}
            </div>

            {result && (
              <span className="text-[11px] font-mono text-slate-400">
                {result.executionTimeMs}ms · Exit: {result.exitCode}
              </span>
            )}
          </div>

          {/* Terminal Screen Container */}
          <div className="flex-1 flex flex-col rounded-xl overflow-hidden border border-slate-800 bg-[#070913] p-3 font-mono text-xs text-slate-200 shadow-inner min-h-[260px]">
            {activeTab === "preview" && (result?.previewHtml || isWebLanguage) ? (
              <iframe
                title="Live Execution Preview"
                srcDoc={result?.previewHtml || code}
                sandbox="allow-scripts"
                className="w-full h-full min-h-[240px] rounded border-0 bg-white"
              />
            ) : (
              <div className="flex-1 flex flex-col justify-between overflow-auto">
                <div className="space-y-1 overflow-auto">
                  {/* Terminal Initial Greeting */}
                  <div className="text-slate-400 text-[11px] pb-2 border-b border-slate-800/60 mb-2">
                    SkillBase Interactive Execution Terminal [v2.4.0]
                    <br />
                    Type code in the editor and click <strong className="text-emerald-400">Run Code</strong> (or press <strong className="text-emerald-400">Ctrl+Enter</strong>).
                  </div>

                  {/* Execution Output */}
                  {result ? (
                    <pre
                      className={`whitespace-pre-wrap leading-relaxed ${
                        result.status === "error"
                          ? "text-rose-400 font-semibold"
                          : result.language === "sql"
                          ? "text-cyan-300 font-mono"
                          : "text-emerald-300"
                      }`}
                    >
                      {result.output}
                    </pre>
                  ) : (
                    <div className="text-slate-400 italic py-6 text-center">
                      Waiting for execution... Press <span className="text-slate-200">▶ Run Code</span> above.
                    </div>
                  )}
                </div>

                {/* Interactive Shell Input Line */}
                <form onSubmit={handleCmdSubmit} className="mt-3 pt-2 border-t border-slate-800/80 flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">❯</span>
                  <input
                    type="text"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    placeholder={`Run command in ${detectedLang}...`}
                    className="flex-1 bg-transparent text-slate-100 placeholder-slate-400 text-xs font-mono focus:outline-none"
                  />
                  <button type="submit" className="text-[10px] text-slate-400 hover:text-slate-200 bg-slate-800/60 px-2 py-0.5 rounded">
                    Enter ↵
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
