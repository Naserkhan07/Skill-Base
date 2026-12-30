import { useState, useMemo } from "react";
import Avatar from "../learning/Avatar";
import { useAuth } from "../learning/AuthContext";
import {
  BoardEntry,
  useLeaderboard,
} from "../learning/leaderboard";

const liveHomeTicker = [
  "✦ Sarah Chen solved Python Async Algorithms (+150 XP)",
  "✦ Marcus Vance promoted to Diamond Division",
  "✦ Elena Rostova reached a 14-Day Streak Bonus",
  "✦ Diego Ramirez built full-stack GraphQL project (+250 XP)",
  "✦ Amara Patel climbed to #1 Apex Grandmaster",
  "✦ Rohan Sharma unlocked Verified Rust Specialist Badge",
];

export default function HomeArenaLeaderboard({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { user } = useAuth();
  const board = useLeaderboard();
  const [selectedRival, setSelectedRival] = useState<BoardEntry | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "grandmaster" | "diamond" | "gold">("all");

  const top1 = board.entries[0];
  const top2 = board.entries[1];
  const top3 = board.entries[2];

  // Filtered preview entries
  const previewEntries = useMemo(() => {
    let list = board.entries;
    if (activeTab === "grandmaster") list = list.filter((e) => e.score >= 500);
    else if (activeTab === "diamond") list = list.filter((e) => e.score >= 200 && e.score < 500);
    else if (activeTab === "gold") list = list.filter((e) => e.score >= 70 && e.score < 200);
    return list.slice(0, 6);
  }, [board.entries, activeTab]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12" aria-labelledby="home-arena-title">
      {/* Container with lowkey glassmorphic backdrop and subtle border */}
      <div className="relative rounded-3xl p-6 sm:p-10 border border-white/10 bg-black/65 backdrop-blur-2xl shadow-2xl overflow-hidden [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
        {/* Glow ambient light */}
        <div className="absolute top-0 right-10 w-96 h-96 rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-80 h-80 rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />

        {/* Header Bar */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-neutral-800">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                LIVE ARENA LEAGUE
              </span>
              <span className="text-xs font-mono text-white/90 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
                Season 01 · Global Standings
              </span>
            </div>
            <h2 id="home-arena-title" className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              SkillBase Arena: Global Developer League
            </h2>
            <p className="text-white/90 font-medium text-sm sm:text-base mt-1 max-w-2xl leading-relaxed">
              Real-time competitive developer rankings. Clear lessons, build practical projects, retain daily streaks, and rise onto the worldwide championship podium.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("/leaderboard")}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all shadow-lg flex items-center gap-2 group pressable"
            >
              <span>Explore Full League</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>

        {/* Live Combat Activity Ticker */}
        <div className="relative z-10 py-3 border-b border-neutral-900 overflow-hidden text-xs font-mono text-white/90 flex items-center gap-4">
          <span className="shrink-0 text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Live Feed:
          </span>
          <div className="overflow-x-auto whitespace-nowrap scrollbar-none flex gap-8">
            {liveHomeTicker.map((msg, i) => (
              <span key={i} className="text-white/90">
                {msg}
              </span>
            ))}
          </div>
        </div>

        {/* ── TOP 3 APEX CHAMPIONSHIP PODIUM ── */}
        <div className="relative z-10 mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <span>🏆</span> Apex Championship Stage
            </h3>
            <span className="text-xs text-white/80 font-mono">Top 3 Global Leaders</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
            {/* #2 SILVER PODIUM */}
            {top2 && (
              <div
                onClick={() => setSelectedRival(top2)}
                className="order-2 md:order-1 p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer relative group flex flex-col items-center text-center shadow-lg [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.06)]"
              >
                <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-neutral-900 text-white border border-neutral-700">
                  #2 SILVER
                </div>
                <div className="relative mb-3">
                  <Avatar name={top2.name} dataUrl={top2.avatar} size={72} />
                  <span className="absolute -bottom-2 -right-2 text-xl" title="Silver Medalist">
                    🥈
                  </span>
                </div>
                <div className="font-bold text-white text-lg group-hover:text-emerald-400 transition-colors">
                  {top2.name}
                </div>
                <div className="text-xs text-white/80 mt-0.5">{top2.discipline}</div>
                <div className="mt-3 py-1.5 px-4 rounded-xl bg-neutral-900 border border-neutral-800 w-full flex items-center justify-between font-mono text-xs">
                  <span className="text-white/80">SCORE</span>
                  <span className="text-white font-black text-sm">{top2.score} XP</span>
                </div>
                <div className="mt-2 text-[11px] text-white/70 font-mono flex gap-3">
                  <span>📚 {top2.lessons} lessons</span>
                  <span>🔥 {top2.streak}d streak</span>
                </div>
              </div>
            )}

            {/* #1 GOLD APEX GRANDMASTER PODIUM */}
            {top1 && (
              <div
                onClick={() => setSelectedRival(top1)}
                className="order-1 md:order-2 p-7 rounded-2xl bg-gradient-to-b from-neutral-900/80 to-black/80 backdrop-blur-2xl border-2 border-amber-500/60 hover:border-amber-400 transition-all cursor-pointer relative group flex flex-col items-center text-center shadow-2xl scale-[1.03] z-10 [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.12)]"
              >
                <div className="absolute -top-3.5 px-3 py-1 rounded-full text-xs font-mono font-extrabold bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-lg flex items-center gap-1.5">
                  <span>👑</span> APEX GRANDMASTER
                </div>
                <div className="relative mb-3 mt-1">
                  <div className="absolute -inset-2 rounded-full bg-amber-400/20 blur-md animate-pulse" />
                  <Avatar name={top1.name} dataUrl={top1.avatar} size={84} />
                  <span className="absolute -bottom-2 -right-2 text-2xl" title="Apex Champion">
                    🥇
                  </span>
                </div>
                <div className="font-black text-white text-xl group-hover:text-amber-300 transition-colors">
                  {top1.name}
                </div>
                <div className="text-xs text-amber-200/90 font-medium mt-0.5">{top1.discipline}</div>
                <div className="mt-3 py-2 px-5 rounded-xl bg-neutral-950 border border-amber-500/40 w-full flex items-center justify-between font-mono text-xs">
                  <span className="text-amber-400/90 font-bold">WORLD LEADER</span>
                  <span className="text-white font-black text-base">{top1.score} XP</span>
                </div>
                <div className="mt-2 text-xs text-white/90 font-mono flex gap-4">
                  <span>📚 {top1.lessons} lessons</span>
                  <span>🚀 {top1.projects} projects</span>
                  <span>🔥 {top1.streak}d streak</span>
                </div>
              </div>
            )}

            {/* #3 BRONZE PODIUM */}
            {top3 && (
              <div
                onClick={() => setSelectedRival(top3)}
                className="order-3 md:order-3 p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer relative group flex flex-col items-center text-center shadow-lg [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.06)]"
              >
                <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-neutral-900 text-white border border-neutral-700">
                  #3 BRONZE
                </div>
                <div className="relative mb-3">
                  <Avatar name={top3.name} dataUrl={top3.avatar} size={72} />
                  <span className="absolute -bottom-2 -right-2 text-xl" title="Bronze Medalist">
                    🥉
                  </span>
                </div>
                <div className="font-bold text-white text-lg group-hover:text-emerald-400 transition-colors">
                  {top3.name}
                </div>
                <div className="text-xs text-white/80 mt-0.5">{top3.discipline}</div>
                <div className="mt-3 py-1.5 px-4 rounded-xl bg-neutral-900 border border-neutral-800 w-full flex items-center justify-between font-mono text-xs">
                  <span className="text-white/80">SCORE</span>
                  <span className="text-white font-black text-sm">{top3.score} XP</span>
                </div>
                <div className="mt-2 text-[11px] text-white/70 font-mono flex gap-3">
                  <span>📚 {top3.lessons} lessons</span>
                  <span>🔥 {top3.streak}d streak</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── USER COMBAT HUD BANNER ── */}
        <div className="relative z-10 mt-8 p-5 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.06)]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar name={board.you.name} dataUrl={board.you.avatar} size={54} />
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded bg-neutral-800 border border-neutral-700 text-[10px] font-mono font-bold text-white">
                #{board.you.rank}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-white text-base">{board.you.name} (You)</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-neutral-900 text-emerald-400 border border-emerald-800/40">
                  {board.standing.division} · Lv {board.standing.level}
                </span>
                <span className="text-xs font-mono text-white/80">
                  Top {Math.max(1, 100 - board.percentile)}% Global
                </span>
              </div>
              <div className="text-xs text-white/80 font-mono mt-0.5">
                Current Battle XP: <strong className="text-white font-black">{board.you.score} XP</strong> · Streak: 🔥 {board.you.streak} days
              </div>
            </div>
          </div>

          {/* Level Progress Bar & Navigation CTA */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-48 sm:w-60 space-y-1">
              <div className="flex justify-between text-xs font-mono text-white/80">
                <span>Next Tier Unlock</span>
                <span className="text-white font-bold">{board.standing.progressPercent}%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-900 border border-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-neutral-200 to-white transition-all duration-500"
                  style={{ width: `${board.standing.progressPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("/leaderboard")}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 transition-all pressable shrink-0"
            >
              Open Battle Card →
            </button>
          </div>
        </div>

        {/* ── TOP CONTENDERS PREVIEW TABLE ── */}
        <div className="relative z-10 mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Division Contenders
              </span>
              <span className="text-xs text-white/70 font-mono">({board.total} verified competitors)</span>
            </div>

            {/* Division Filter Tabs */}
            <div className="flex gap-1.5 p-1 rounded-xl bg-black border border-neutral-800">
              {(["all", "grandmaster", "diamond", "gold"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                    activeTab === tab
                      ? "bg-white text-black font-bold"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {tab === "all" ? "All Divisions" : tab.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            <table className="w-full text-left text-sm font-mono">
              <thead>
                <tr className="border-b border-neutral-800 text-xs text-white/80 bg-neutral-950 uppercase">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Competitor</th>
                  <th className="py-3 px-4">Discipline</th>
                  <th className="py-3 px-4">Division</th>
                  <th className="py-3 px-4 text-right">Battle XP</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                {previewEntries.map((entry) => {
                  const isYou = entry.isYou;
                  return (
                    <tr
                      key={entry.id}
                      className={`hover:bg-neutral-900/60 transition-colors ${
                        isYou ? "bg-white/[0.04]" : ""
                      }`}
                    >
                      <td className="py-3 px-4 font-bold text-white">
                        {entry.rank === 1 ? (
                          <span className="text-amber-400 font-extrabold flex items-center gap-1">
                            <span>👑</span> #1
                          </span>
                        ) : entry.rank === 2 ? (
                          <span className="text-neutral-300 font-bold flex items-center gap-1">
                            <span>🥈</span> #2
                          </span>
                        ) : entry.rank === 3 ? (
                          <span className="text-amber-600 font-bold flex items-center gap-1">
                            <span>🥉</span> #3
                          </span>
                        ) : (
                          `#${entry.rank}`
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={entry.name} dataUrl={entry.avatar} size={32} />
                          <div>
                            <span className="text-white font-bold block leading-none">
                              {entry.name} {isYou && <span className="text-emerald-400 text-xs">(You)</span>}
                            </span>
                            <span className="text-[11px] text-white/70 block mt-0.5">
                              {entry.badge}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-white/90">{entry.discipline}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-neutral-900 text-white border border-neutral-800">
                          {entry.division}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="font-bold text-white text-base">{entry.score}</span>
                        <span className="text-xs text-white/70 ml-1">XP</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedRival(entry)}
                          className="px-2.5 py-1 rounded-lg text-xs bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 transition-all"
                        >
                          Compare
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => onNavigate("/leaderboard")}
              className="text-xs font-mono font-bold text-white hover:text-emerald-400 hover:underline transition-colors"
            >
              View Full Interactive Arena & All {board.total} Competitors →
            </button>
          </div>
        </div>
      </div>

      {/* Rival Comparison Modal */}
      {selectedRival && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedRival(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-neutral-950 border border-neutral-800 p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="text-lg">⚔️</span>
                <h4 className="font-black text-white text-lg font-mono">Head-to-Head Duel</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRival(null)}
                className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {/* You */}
              <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center">
                <div className="flex justify-center mb-2">
                  <Avatar name={board.you.name} dataUrl={board.you.avatar} size={48} />
                </div>
                <div className="font-bold text-white text-sm truncate">{board.you.name} (You)</div>
                <div className="text-xs text-white/70 font-mono">#{board.you.rank} Worldwide</div>
                <div className="text-xl font-black text-white mt-2">{board.you.score} <span className="text-xs text-amber-400">XP</span></div>
              </div>

              {/* Rival */}
              <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center">
                <div className="flex justify-center mb-2">
                  <Avatar name={selectedRival.name} dataUrl={selectedRival.avatar} size={48} />
                </div>
                <div className="font-bold text-white text-sm truncate">{selectedRival.name}</div>
                <div className="text-xs text-white/70 font-mono">#{selectedRival.rank} Worldwide</div>
                <div className="text-xl font-black text-white mt-2">{selectedRival.score} <span className="text-xs text-amber-400">XP</span></div>
              </div>
            </div>

            {/* Comparison Metrics */}
            <div className="mt-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between py-1.5 px-3 rounded-lg bg-black border border-neutral-900 text-white">
                <span>Completed Lessons</span>
                <span><strong>{board.you.lessons}</strong> vs <strong>{selectedRival.lessons}</strong></span>
              </div>
              <div className="flex justify-between py-1.5 px-3 rounded-lg bg-black border border-neutral-900 text-white">
                <span>Daily Streak</span>
                <span><strong>{board.you.streak}d</strong> vs <strong>{selectedRival.streak}d</strong></span>
              </div>
              <div className="flex justify-between py-1.5 px-3 rounded-lg bg-black border border-neutral-900 text-white">
                <span>Shipped Projects</span>
                <span><strong>{board.you.projects}</strong> vs <strong>{selectedRival.projects}</strong></span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedRival(null);
                  onNavigate("/leaderboard");
                }}
                className="w-full py-2.5 rounded-xl font-bold text-xs bg-white text-black hover:bg-neutral-200 transition-all text-center"
              >
                Go to Global Leaderboard Page →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
