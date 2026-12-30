import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import AccountShell from "./AccountShell";
import Avatar from "./Avatar";
import { useAuth } from "./AuthContext";
import {
  BoardEntry,
  divisionLadder,
  scoreWeights,
  useLeaderboard,
} from "./leaderboard";

type LeagueDivision = "all" | "grandmaster" | "diamond" | "gold" | "novice" | "local";
type SortMode = "rank" | "score" | "lessons" | "streak";

const liveTickerItems = [
  "✦ Sarah Chen solved Python Async Algorithms (+150 XP)",
  "✦ Marcus Vance promoted to Diamond Division",
  "✦ Elena Rostova reached a 14-Day Streak Bonus",
  "✦ Diego Ramirez built full-stack GraphQL project (+250 XP)",
  "✦ Amara Patel climbed to #1 Apex Grandmaster",
  "✦ Rohan Sharma unlocked Verified Rust Specialist Badge",
];

export default function LeaderboardPage() {
  const { user } = useAuth();
  const board = useLeaderboard();
  const navigate = useNavigate();

  const [divisionFilter, setDivisionFilter] = useState<LeagueDivision>("all");
  const [disciplineFilter, setDisciplineFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("rank");
  const [selectedRival, setSelectedRival] = useState<BoardEntry | null>(null);
  const [showRulesModal, setShowRulesModal] = useState(false);

  // Top 3 Podium
  const top1 = board.entries[0];
  const top2 = board.entries[1];
  const top3 = board.entries[2];
  const topScore = top1?.score || 1;

  // Filter & Sort entries
  const filteredEntries = useMemo(() => {
    let result = [...board.entries];

    // Division Filter
    if (divisionFilter === "local") {
      result = result.filter((e) => e.isLocal);
    } else if (divisionFilter === "grandmaster") {
      result = result.filter((e) => e.score >= 500);
    } else if (divisionFilter === "diamond") {
      result = result.filter((e) => e.score >= 200 && e.score < 500);
    } else if (divisionFilter === "gold") {
      result = result.filter((e) => e.score >= 70 && e.score < 200);
    } else if (divisionFilter === "novice") {
      result = result.filter((e) => e.score < 70);
    }

    // Discipline Filter
    if (disciplineFilter !== "All") {
      result = result.filter((e) => e.discipline.toLowerCase().includes(disciplineFilter.toLowerCase()));
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.region.toLowerCase().includes(q) ||
          e.discipline.toLowerCase().includes(q) ||
          e.headline.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortMode === "score") {
      result.sort((a, b) => b.score - a.score);
    } else if (sortMode === "lessons") {
      result.sort((a, b) => b.lessons - a.lessons);
    } else if (sortMode === "streak") {
      result.sort((a, b) => b.streak - a.streak);
    } else {
      result.sort((a, b) => a.rank - b.rank);
    }

    return result;
  }, [board.entries, divisionFilter, disciplineFilter, searchQuery, sortMode]);

  // Points to overtake player immediately ahead
  const playerAhead = board.entries.find((e) => e.rank === board.you.rank - 1);
  const pointsToOvertake = playerAhead ? Math.max(1, playerAhead.score - board.you.score + 1) : 0;

  return (
    <AccountShell active="leaderboard">
      <div className="min-h-screen bg-black text-white px-4 py-8 max-w-7xl mx-auto space-y-10 selection:bg-neutral-800">
        
        {/* ── TOP HERO HEADER & SEASON BANNER ── */}
        <div className="relative rounded-2xl p-6 sm:p-10 border border-neutral-800 bg-gradient-to-b from-neutral-900/90 to-black overflow-hidden shadow-2xl">
          {/* Ambient Cyber Lighting */}
          <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-neutral-700/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 left-10 w-96 h-96 rounded-full bg-neutral-800/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  SEASON 01 // OBSIDIAN DAWN
                </span>
                <span className="text-xs font-mono text-neutral-400 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
                  ⏱️ 14d 08h Remaining
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                Global Developer Arena
              </h1>
              <p className="text-neutral-400 text-sm sm:text-base max-w-2xl leading-relaxed">
                Step onto the worldwide competitive ladder. Solve live programming lessons, build real-world software, maintain streaks, and climb from Novice to Apex Grandmaster.
              </p>
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowRulesModal(true)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 transition-all flex items-center gap-2"
              >
                <span>📜</span> Scoring Protocol
              </button>
              <button
                type="button"
                onClick={() => navigate("/#tutorials")}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all shadow-lg flex items-center gap-2"
              >
                <span>⚡</span> Launch Practice
              </button>
            </div>
          </div>

          {/* Live Activity Ticker */}
          <div className="mt-8 pt-5 border-t border-neutral-800/80 flex items-center gap-3 overflow-hidden text-xs font-mono text-neutral-400">
            <span className="uppercase font-bold tracking-wider text-neutral-300 shrink-0 flex items-center gap-1.5">
              <span className="text-amber-400">⚡</span> LIVE FEED:
            </span>
            <div className="flex gap-8 animate-pulse truncate">
              {liveTickerItems.map((item, idx) => (
                <span key={idx} className="shrink-0 text-neutral-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── YOUR COMBAT HUD (STICKY PROFILE STRIP) ── */}
        <div className="rounded-2xl p-6 border border-neutral-800 bg-[#0a0a0a] shadow-lg relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Player Identity */}
            <div className="flex items-center gap-4 w-full lg:w-auto">
              <div className="relative shrink-0">
                <Avatar name={board.you.name} avatar={board.you.avatar} size="lg" />
                <span className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white text-black shadow-md">
                  #{board.you.rank}
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-bold text-white truncate">{board.you.name}</h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-neutral-900 text-neutral-300 border border-neutral-800">
                    {board.standing.division} · Lv {board.standing.level}
                  </span>
                  <span className="text-xs text-neutral-400 font-mono">
                    Top {Math.max(1, 100 - board.percentile)}%
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-1 truncate">
                  {board.you.discipline} · {board.you.headline}
                </p>
              </div>
            </div>

            {/* Combat Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
              <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-center min-w-[110px]">
                <span className="text-[11px] font-mono uppercase text-neutral-500 block">Total Points</span>
                <span className="text-lg font-black text-white">{board.you.score} <span className="text-xs text-amber-400">XP</span></span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-center min-w-[110px]">
                <span className="text-[11px] font-mono uppercase text-neutral-500 block">Lessons Cleared</span>
                <span className="text-lg font-black text-white">{board.you.lessons}</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-center min-w-[110px]">
                <span className="text-[11px] font-mono uppercase text-neutral-500 block">Active Streak</span>
                <span className="text-lg font-black text-white">🔥 {board.you.streak}d</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-center min-w-[110px]">
                <span className="text-[11px] font-mono uppercase text-neutral-500 block">Mini Projects</span>
                <span className="text-lg font-black text-white">🚀 {board.you.projects}</span>
              </div>
            </div>

            {/* Rank-Up Meter */}
            <div className="w-full lg:w-64 space-y-1.5 shrink-0">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-neutral-400">Level {board.standing.level + 1} Goal</span>
                <span className="text-white font-bold">{board.standing.progressPercent}%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-900 overflow-hidden border border-neutral-800">
                <div
                  className="h-full bg-gradient-to-r from-neutral-200 to-white transition-all duration-500"
                  style={{ width: `${board.standing.progressPercent}%` }}
                />
              </div>
              <div className="text-[11px] text-neutral-400 font-mono text-right">
                {playerAhead ? (
                  <span>🎯 <strong className="text-white">{pointsToOvertake} XP</strong> to pass #{playerAhead.rank} {playerAhead.name}</span>
                ) : (
                  <span className="text-amber-400 font-bold">👑 You lead the world!</span>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* ── CHAMPIONSHIP PODIUM (TOP 3) ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>🏆</span> Championship Grand Stage
            </h2>
            <span className="text-xs font-mono text-neutral-500">Live Tier 1 Roster</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
            
            {/* #2 RUNNER-UP (SILVER) */}
            {top2 && (
              <div
                onClick={() => setSelectedRival(top2)}
                className="order-2 md:order-1 p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-700 transition-all cursor-pointer relative group flex flex-col items-center text-center shadow-lg"
              >
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-neutral-900 text-neutral-300 border border-neutral-700">
                  #2 SILVER
                </div>
                <div className="relative mb-3">
                  <Avatar name={top2.name} avatar={top2.avatar} size="lg" />
                  <span className="absolute -bottom-1 -right-1 text-lg">🥈</span>
                </div>
                <h3 className="font-bold text-white text-lg group-hover:text-neutral-200">{top2.name}</h3>
                <span className="text-xs text-neutral-400 font-mono mt-0.5">{top2.region} · {top2.discipline}</span>
                <div className="mt-4 pt-4 border-t border-neutral-900 w-full flex justify-around text-xs font-mono">
                  <div><span className="text-neutral-500 block">SCORE</span><strong className="text-white font-bold">{top2.score}</strong></div>
                  <div><span className="text-neutral-500 block">LESSONS</span><strong className="text-white font-bold">{top2.lessons}</strong></div>
                  <div><span className="text-neutral-500 block">STREAK</span><strong className="text-white font-bold">🔥 {top2.streak}d</strong></div>
                </div>
                <button
                  type="button"
                  className="mt-4 w-full py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 text-neutral-300 transition-all border border-neutral-800"
                >
                  Inspect Combat Profile
                </button>
              </div>
            )}

            {/* #1 APEX GRANDMASTER (GOLD - CENTER ELEVATED) */}
            {top1 && (
              <div
                onClick={() => setSelectedRival(top1)}
                className="order-1 md:order-2 p-8 rounded-2xl bg-gradient-to-b from-neutral-900 via-[#0d0d0d] to-black border-2 border-amber-500/40 hover:border-amber-400 transition-all cursor-pointer relative group flex flex-col items-center text-center shadow-2xl scale-100 md:scale-105"
              >
                <div className="absolute -top-3.5 px-3 py-1 rounded-full text-xs font-mono font-black bg-gradient-to-r from-amber-400 to-amber-600 text-black shadow-lg uppercase tracking-wider flex items-center gap-1.5">
                  <span>👑</span> #1 APEX CHAMPION
                </div>
                <div className="relative mb-4 mt-2">
                  <div className="absolute -inset-2 rounded-full bg-amber-500/20 blur-md animate-pulse" />
                  <Avatar name={top1.name} avatar={top1.avatar} size="xl" />
                  <span className="absolute -top-2 -right-2 text-2xl animate-bounce">👑</span>
                </div>
                <h3 className="font-black text-xl text-white group-hover:text-amber-200">{top1.name}</h3>
                <span className="text-xs text-amber-300 font-mono mt-0.5">{top1.region} · {top1.discipline}</span>
                <div className="mt-5 pt-4 border-t border-neutral-800 w-full flex justify-around text-xs font-mono">
                  <div><span className="text-neutral-500 block">SCORE</span><strong className="text-amber-400 text-base font-black">{top1.score} XP</strong></div>
                  <div><span className="text-neutral-500 block">LESSONS</span><strong className="text-white text-base font-bold">{top1.lessons}</strong></div>
                  <div><span className="text-neutral-500 block">STREAK</span><strong className="text-white text-base font-bold">🔥 {top1.streak}d</strong></div>
                </div>
                <button
                  type="button"
                  className="mt-5 w-full py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-black transition-all shadow-md"
                >
                  View Champion Stats
                </button>
              </div>
            )}

            {/* #3 THIRD PLACE (BRONZE) */}
            {top3 && (
              <div
                onClick={() => setSelectedRival(top3)}
                className="order-3 p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-700 transition-all cursor-pointer relative group flex flex-col items-center text-center shadow-lg"
              >
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-neutral-900 text-neutral-300 border border-neutral-700">
                  #3 BRONZE
                </div>
                <div className="relative mb-3">
                  <Avatar name={top3.name} avatar={top3.avatar} size="lg" />
                  <span className="absolute -bottom-1 -right-1 text-lg">🥉</span>
                </div>
                <h3 className="font-bold text-white text-lg group-hover:text-neutral-200">{top3.name}</h3>
                <span className="text-xs text-neutral-400 font-mono mt-0.5">{top3.region} · {top3.discipline}</span>
                <div className="mt-4 pt-4 border-t border-neutral-900 w-full flex justify-around text-xs font-mono">
                  <div><span className="text-neutral-500 block">SCORE</span><strong className="text-white font-bold">{top3.score}</strong></div>
                  <div><span className="text-neutral-500 block">LESSONS</span><strong className="text-white font-bold">{top3.lessons}</strong></div>
                  <div><span className="text-neutral-500 block">STREAK</span><strong className="text-white font-bold">🔥 {top3.streak}d</strong></div>
                </div>
                <button
                  type="button"
                  className="mt-4 w-full py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 text-neutral-300 transition-all border border-neutral-800"
                >
                  Inspect Combat Profile
                </button>
              </div>
            )}

          </div>
        </div>

        {/* ── LEAGUE CONTROLS & SEARCH BAR ── */}
        <div className="space-y-4 pt-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            
            {/* Division Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0a0a0a] border border-neutral-800">
              {[
                { id: "all", label: "All Leagues" },
                { id: "grandmaster", label: "Grandmaster" },
                { id: "diamond", label: "Diamond" },
                { id: "gold", label: "Gold" },
                { id: "novice", label: "Challenger" },
                { id: "local", label: "This Machine" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDivisionFilter(tab.id as LeagueDivision)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    divisionFilter === tab.id
                      ? "bg-white text-black shadow-sm font-bold"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input & Sorter */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter competitor..."
                  className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-xl px-3.5 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Quick Sort Dropdown */}
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="bg-[#0a0a0a] border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-neutral-300 focus:outline-none focus:border-neutral-600 cursor-pointer"
              >
                <option value="rank">Sort: Rank</option>
                <option value="score">Sort: XP Points</option>
                <option value="lessons">Sort: Lessons</option>
                <option value="streak">Sort: Streak</option>
              </select>
            </div>
          </div>

          {/* Discipline Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="text-neutral-500 font-mono shrink-0">DISCIPLINE:</span>
            {["All", "Web", "Python", "Systems", "Data", "React"].map((disc) => (
              <button
                key={disc}
                type="button"
                onClick={() => setDisciplineFilter(disc)}
                className={`px-2.5 py-1 rounded-full border transition-all shrink-0 ${
                  disciplineFilter === disc
                    ? "bg-neutral-800 border-neutral-600 text-white font-bold"
                    : "border-neutral-900 bg-black text-neutral-400 hover:text-white"
                }`}
              >
                {disc}
              </button>
            ))}
          </div>
        </div>

        {/* ── THE ARENA COMBAT ROSTER TABLE ── */}
        <div className="rounded-2xl border border-neutral-800 bg-[#0a0a0a] overflow-hidden shadow-2xl">
          <div className="p-4 sm:p-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
            <div>
              <h3 className="font-bold text-white text-base">Combatant Standings</h3>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Showing {filteredEntries.length} of {board.total} active engineers
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-neutral-500">
              <span>SCORE CURVE: RELATIVE TO APEX</span>
            </div>
          </div>

          <div className="divide-y divide-neutral-900 overflow-x-auto">
            {filteredEntries.length === 0 ? (
              <div className="py-16 text-center text-neutral-500 font-mono text-sm">
                No combatants matched your search filters.
              </div>
            ) : (
              filteredEntries.map((entry) => {
                const isSelected = selectedRival?.id === entry.id;
                const scorePercent = Math.min(100, Math.round((entry.score / topScore) * 100));

                return (
                  <div
                    key={entry.id}
                    className={`flex items-center justify-between px-4 sm:px-6 py-4 hover:bg-neutral-900/40 transition-colors gap-4 ${
                      entry.isYou ? "bg-neutral-900/70 border-l-4 border-l-white" : ""
                    } ${isSelected ? "ring-1 ring-neutral-700" : ""}`}
                  >
                    {/* Rank Number & Badge */}
                    <div className="flex items-center gap-3 w-12 sm:w-16 shrink-0">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                          entry.rank === 1
                            ? "bg-amber-400 text-black shadow-md shadow-amber-400/20"
                            : entry.rank === 2
                            ? "bg-neutral-300 text-black"
                            : entry.rank === 3
                            ? "bg-amber-700 text-white"
                            : "bg-neutral-900 text-neutral-400 border border-neutral-800"
                        }`}
                      >
                        {entry.rank}
                      </span>
                    </div>

                    {/* Avatar & Developer Meta */}
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <Avatar name={entry.name} avatar={entry.avatar} size="md" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-white text-sm truncate">{entry.name}</span>
                          {entry.isYou && (
                            <span className="px-2 py-0.2 rounded-full text-[10px] font-mono font-black uppercase bg-white text-black">
                              YOU
                            </span>
                          )}
                          {entry.isLocal && !entry.isYou && (
                            <span className="px-2 py-0.2 rounded-full text-[10px] font-mono uppercase bg-neutral-800 text-neutral-400">
                              LOCAL
                            </span>
                          )}
                          {entry.streak >= 5 && (
                            <span className="text-xs text-amber-400 font-mono" title={`${entry.streak} day streak`}>
                              🔥 {entry.streak}d
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-400 font-mono truncate mt-0.5">
                          {entry.region} · {entry.discipline} · <span className="text-neutral-500">{entry.headline}</span>
                        </p>
                      </div>
                    </div>

                    {/* Relative XP Bar (Hidden on small mobile) */}
                    <div className="hidden md:flex flex-col gap-1 w-32 shrink-0">
                      <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-neutral-300 rounded-full"
                          style={{ width: `${scorePercent}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-neutral-500 font-mono text-right">{scorePercent}% of Apex</span>
                    </div>

                    {/* Combat Details (Lessons & Projects) */}
                    <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-neutral-400 shrink-0">
                      <span>{entry.lessons} lessons</span>
                      <span>·</span>
                      <span>{entry.projects} projects</span>
                    </div>

                    {/* Score / XP */}
                    <div className="text-right shrink-0 min-w-[70px]">
                      <span className="text-sm sm:text-base font-black text-white block">
                        {entry.score}
                      </span>
                      <span className="text-[10px] text-neutral-500 font-mono uppercase block">XP Points</span>
                    </div>

                    {/* Compare Button */}
                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedRival(entry)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white transition-all"
                      >
                        Compare
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* ── HEAD-TO-HEAD RIVAL COMPARISON MODAL ── */}
        {selectedRival && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-lg rounded-2xl bg-[#0a0a0a] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-2xl">
              
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚔️</span>
                  <h3 className="font-black text-white text-lg">Combat Comparison</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRival(null)}
                  className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Side by side heads */}
              <div className="grid grid-cols-2 gap-4 text-center items-center">
                <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800">
                  <Avatar name={board.you.name} avatar={board.you.avatar} size="lg" className="mx-auto mb-2" />
                  <strong className="text-white text-sm block truncate">{board.you.name} (You)</strong>
                  <span className="text-xs text-neutral-400 font-mono">#{board.you.rank} · {board.standing.division}</span>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800">
                  <Avatar name={selectedRival.name} avatar={selectedRival.avatar} size="lg" className="mx-auto mb-2" />
                  <strong className="text-white text-sm block truncate">{selectedRival.name}</strong>
                  <span className="text-xs text-neutral-400 font-mono">#{selectedRival.rank} · {selectedRival.division}</span>
                </div>
              </div>

              {/* Metrics diff */}
              <div className="space-y-3 font-mono text-xs">
                {[
                  { label: "Total Score (XP)", you: board.you.score, rival: selectedRival.score },
                  { label: "Lessons Completed", you: board.you.lessons, rival: selectedRival.lessons },
                  { label: "Shipped Projects", you: board.you.projects, rival: selectedRival.projects },
                  { label: "Active Day Streak", you: board.you.streak, rival: selectedRival.streak },
                ].map((row) => {
                  const youLeads = row.you >= row.rival;
                  return (
                    <div key={row.label} className="p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-900 flex justify-between items-center">
                      <span className={youLeads ? "text-white font-bold" : "text-neutral-400"}>{row.you}</span>
                      <span className="text-neutral-400 text-center uppercase tracking-wider text-[11px]">{row.label}</span>
                      <span className={!youLeads ? "text-white font-bold" : "text-neutral-400"}>{row.rival}</span>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRival(null);
                    navigate("/#tutorials");
                  }}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all text-center"
                >
                  Clear Lessons & Overtake
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRival(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ── SCORING PROTOCOL GUIDE MODAL ── */}
        {showRulesModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-lg rounded-2xl bg-[#0a0a0a] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-2xl">
              
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <span className="text-lg">📜</span>
                  <h3 className="font-black text-white text-lg">Arena Scoring Protocol</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRulesModal(false)}
                  className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <p className="text-neutral-300 font-sans leading-relaxed">
                  Arena points (XP) are awarded strictly through verified hands-on engineering progress:
                </p>

                <div className="divide-y divide-neutral-900 border border-neutral-900 rounded-xl overflow-hidden">
                  <div className="p-3 bg-neutral-950 flex justify-between">
                    <span className="text-neutral-300">Complete any course lesson</span>
                    <strong className="text-white">+{scoreWeights.completedTopic} XP</strong>
                  </div>
                  <div className="p-3 bg-neutral-950 flex justify-between">
                    <span className="text-neutral-300">Ship a portfolio practice project</span>
                    <strong className="text-white">+{scoreWeights.project} XP</strong>
                  </div>
                  <div className="p-3 bg-neutral-950 flex justify-between">
                    <span className="text-neutral-300">Score 100% on a topic quiz</span>
                    <strong className="text-white">+{scoreWeights.quizCorrect} XP</strong>
                  </div>
                  <div className="p-3 bg-neutral-950 flex justify-between">
                    <span className="text-neutral-300">Daily learning streak (per day)</span>
                    <strong className="text-white">+{scoreWeights.streakDay} XP</strong>
                  </div>
                  <div className="p-3 bg-neutral-950 flex justify-between">
                    <span className="text-neutral-300">Active learning calendar day</span>
                    <strong className="text-white">+{scoreWeights.activeDay} XP</strong>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-[11px] text-neutral-400">
                  🛡️ <strong>Fair Play Guarantee:</strong> All progress is calculated deterministically from active code runs, lesson completions, and streak records.
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowRulesModal(false)}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all text-center"
              >
                Understood
              </button>

            </div>
          </div>
        )}

      </div>
    </AccountShell>
  );
}
