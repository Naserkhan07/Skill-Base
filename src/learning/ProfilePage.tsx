import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AccountShell from "./AccountShell";
import Avatar, { AvatarUploadButton, fileToAvatarDataUrl } from "./Avatar";
import { useAuth } from "./AuthContext";
import { useLearner } from "./LearnerContext";
import { courseOptions, useLeaderboard } from "./leaderboard";
import { courses, sectionsByPath } from "../data/navigation";

const bioLimit = 280;
const skillsLimit = 10;

interface Draft {
  displayName: string;
  username: string;
  email: string;
  pronouns: string;
  headline: string;
  bio: string;
  location: string;
  website: string;
  skills: string[];
  goals: string;
  favoriteCourse: string;
  avatar: string;
}

const presetAvatars = [
  {
    id: "fox",
    label: "Fox",
    emoji: "🦊",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%23f97316"/><stop offset="100%" stop-color="%23ea580c"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">🦊</text></svg>`,
  },
  {
    id: "rocket",
    label: "Rocket",
    emoji: "🚀",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%236366f1"/><stop offset="100%" stop-color="%234338ca"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">🚀</text></svg>`,
  },
  {
    id: "robot",
    label: "Robot",
    emoji: "🤖",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%2306b6d4"/><stop offset="100%" stop-color="%230e7490"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">🤖</text></svg>`,
  },
  {
    id: "ninja",
    label: "Ninja",
    emoji: "🥷",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%23262626"/><stop offset="100%" stop-color="%23171717"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">🥷</text></svg>`,
  },
  {
    id: "cat",
    label: "Cyber Cat",
    emoji: "🐱",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%23ec4899"/><stop offset="100%" stop-color="%23be185d"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">🐱</text></svg>`,
  },
  {
    id: "coder",
    label: "Coder",
    emoji: "💻",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%2310b981"/><stop offset="100%" stop-color="%23047857"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">💻</text></svg>`,
  },
  {
    id: "lightning",
    label: "Lightning",
    emoji: "⚡",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%23eab308"/><stop offset="100%" stop-color="%23ca8a04"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">⚡</text></svg>`,
  },
  {
    id: "wizard",
    label: "Wizard",
    emoji: "🧙",
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%238b5cf6"/><stop offset="100%" stop-color="%236d28d9"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(%23g)"/><text x="50" y="62" font-size="44" text-anchor="middle">🧙</text></svg>`,
  },
];

function draftFromUser(user: NonNullable<ReturnType<typeof useAuth>["user"]>): Draft {
  const fallbackUsername = user.displayName
    ? user.displayName.toLowerCase().replace(/[^a-z0-9_]/g, "")
    : "learner";
  return {
    displayName: user.displayName,
    username: user.username || fallbackUsername || "learner",
    email: user.email,
    pronouns: user.pronouns,
    headline: user.headline,
    bio: user.bio,
    location: user.location,
    website: user.website,
    skills: user.skills,
    goals: user.goals,
    favoriteCourse: user.favoriteCourse,
    avatar: user.avatar,
  };
}

export default function ProfilePage() {
  const { user, accounts, signUp, signOut, signOutAll, switchAccount, deleteAccount, updateProfile, changePassword } = useAuth();
  const { data } = useLearner();
  const board = useLeaderboard();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"overview" | "courses" | "edit" | "security">("overview");
  const [courseFilter, setCourseFilter] = useState<"all" | "ongoing" | "completed">("ongoing");
  const [draft, setDraft] = useState<Draft | null>(() => (user ? draftFromUser(user) : null));
  const [skillInput, setSkillInput] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [passwordStatus, setPasswordStatus] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setDraft(draftFromUser(user));
    }
  }, [user?.id]);

  // Calculate course completed and ongoing progress
  const courseStats = useMemo(() => {
    return courses.map((course) => {
      const sections = sectionsByPath[course.id] || [];
      const topicList = sections.flatMap((s) => s.items);
      const totalTopics = topicList.length;
      if (totalTopics === 0) return null;

      const completedCount = topicList.filter((item) => {
        const raw = item.path.replace(/^\//, "");
        return data.completedTopics.includes(raw) || data.completedTopics.includes(item.path);
      }).length;

      const visitedCount = topicList.filter((item) => {
        const raw = item.path.replace(/^\//, "");
        return data.visitedTopics.includes(raw) || data.visitedTopics.includes(item.path);
      }).length;

      const progressPercent = Math.round((completedCount / totalTopics) * 100);
      const isCompleted = completedCount === totalTopics && totalTopics > 0;
      const isOngoing = (completedCount > 0 || visitedCount > 0) && !isCompleted;

      // Find next topic to learn
      const nextTopic = topicList.find((item) => {
        const raw = item.path.replace(/^\//, "");
        return !data.completedTopics.includes(raw) && !data.completedTopics.includes(item.path);
      }) || topicList[0];

      return {
        course,
        totalTopics,
        completedCount,
        progressPercent,
        isCompleted,
        isOngoing,
        nextTopic,
      };
    }).filter(Boolean) as {
      course: (typeof courses)[0];
      totalTopics: number;
      completedCount: number;
      progressPercent: number;
      isCompleted: boolean;
      isOngoing: boolean;
      nextTopic: { label: string; path: string };
    }[];
  }, [data.completedTopics, data.visitedTopics]);

  const ongoingCourses = useMemo(() => courseStats.filter((c) => c.isOngoing), [courseStats]);
  const completedCourses = useMemo(() => courseStats.filter((c) => c.isCompleted), [courseStats]);

  // Player ahead on leaderboard
  const playerAhead = useMemo(() => {
    const currentIndex = board.entries.findIndex((e) => e.isYou);
    if (currentIndex > 0) {
      return board.entries[currentIndex - 1];
    }
    return null;
  }, [board.entries]);

  const pointsToOvertake = playerAhead ? Math.max(1, playerAhead.score - board.you.score + 1) : 0;

  // Unauthenticated / Guest View
  if (!user || !draft) {
    return (
      <AccountShell active="profile">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="rounded-3xl p-8 sm:p-12 border border-white/10 bg-black/65 backdrop-blur-2xl shadow-2xl text-center relative overflow-hidden [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-4xl mb-6 shadow-inner">
              👤
            </div>
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
              DEVELOPER IDENTITY
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
              Sign in to Access Your Profile
            </h1>
            <p className="text-white/80 max-w-xl mx-auto mt-3 text-sm sm:text-base leading-relaxed">
              Track your rank on the worldwide leaderboard, customize your username handle, upload your developer avatar, and track ongoing and completed course progress.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link
                to="/login"
                className="px-6 py-3 rounded-xl font-bold text-sm bg-white text-black hover:bg-neutral-200 transition-all shadow-lg pressable"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-6 py-3 rounded-xl font-bold text-sm bg-neutral-900 text-white hover:bg-neutral-800 border border-neutral-700 transition-all pressable"
              >
                Create Account
              </Link>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await signUp("Guest Coder", "guest@skillbase.dev", "Skillbase2026!", "coder_guest");
                  } catch (e) {
                    console.error(e);
                  }
                }}
                className="px-6 py-3 rounded-xl font-bold text-sm bg-emerald-950/80 text-emerald-400 hover:bg-emerald-900 border border-emerald-800/60 transition-all pressable flex items-center gap-2"
              >
                <span>⚡</span> Continue as Instant Guest
              </button>
            </div>
          </div>
        </div>
      </AccountShell>
    );
  }

  const original = draftFromUser(user);
  const isDirty = (Object.keys(original) as (keyof Draft)[]).some((key) =>
    Array.isArray(original[key]) && Array.isArray(draft[key])
      ? original[key].join("|") !== (draft[key] as string[]).join("|")
      : original[key] !== draft[key]
  );

  const setField = <Key extends keyof Draft>(key: Key, value: Draft[Key]) =>
    setDraft((current) => (current ? { ...current, [key]: value } : current));

  const addSkill = () => {
    const skill = skillInput.trim().replace(/,$/, "");
    if (!skill || !draft) return;
    if (draft.skills.some((entry) => entry.toLowerCase() === skill.toLowerCase())) {
      setSkillInput("");
      return;
    }
    if (draft.skills.length >= skillsLimit) {
      setError(`You can list up to ${skillsLimit} skills.`);
      return;
    }
    setField("skills", [...draft.skills, skill]);
    setSkillInput("");
    setError("");
  };

  const handleUsernameChange = (value: string) => {
    const sanitized = value.toLowerCase().replace(/[^a-z0-9_]/g, "");
    setField("username", sanitized);
  };

  const save = () => {
    setError("");
    setStatus("");
    try {
      if (!draft.displayName.trim()) {
        setError("Display name cannot be empty.");
        return;
      }
      if (!draft.username.trim() || draft.username.length < 3) {
        setError("Username must be at least 3 characters long.");
        return;
      }
      updateProfile({
        displayName: draft.displayName.trim(),
        username: draft.username.trim(),
        email: draft.email.trim(),
        pronouns: draft.pronouns.trim(),
        headline: draft.headline.trim(),
        bio: draft.bio.trim(),
        location: draft.location.trim(),
        website: draft.website.trim(),
        skills: draft.skills,
        goals: draft.goals.trim(),
        favoriteCourse: draft.favoriteCourse,
        avatar: draft.avatar,
      });
      setStatus("✓ Profile, username and avatar updated successfully!");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "That change could not be saved.");
    }
  };

  const savePassword = async () => {
    setPasswordError("");
    setPasswordStatus("");
    if (passwords.next !== passwords.confirm) {
      setPasswordError("The new password entries do not match.");
      return;
    }
    try {
      await changePassword(passwords.current, passwords.next);
      setPasswords({ current: "", next: "", confirm: "" });
      setPasswordStatus("✓ Password updated successfully.");
    } catch (passwordChangeError) {
      setPasswordError(passwordChangeError instanceof Error ? passwordChangeError.message : "The password could not be updated.");
    }
  };

  const handleLogout = () => {
    signOut();
    navigate("/");
  };

  const handleLogoutAll = () => {
    signOutAll();
    navigate("/");
  };

  const otherAccounts = accounts.filter((acc) => acc.id !== user.id);

  return (
    <AccountShell active="profile">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        
        {/* ── PROFILE HERO / LIVE IDENTITY CARD ── */}
        <section className="relative rounded-3xl p-6 sm:p-10 border border-white/10 bg-black/65 backdrop-blur-2xl shadow-2xl overflow-hidden [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          {/* Cyber ambient glow */}
          <div className="absolute top-0 right-10 w-96 h-96 rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 left-10 w-80 h-80 rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              {/* Avatar with Camera Action */}
              <div className="relative group shrink-0">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-neutral-700 shadow-2xl bg-neutral-900 flex items-center justify-center">
                  <Avatar name={draft.displayName || user.displayName} avatar={draft.avatar} size="xl" className="w-full h-full object-cover" />
                </div>
                <AvatarUploadButton
                  className="absolute -bottom-2 -right-2 w-10 h-10 rounded-2xl bg-white text-black hover:bg-neutral-200 border-2 border-black flex items-center justify-center text-lg shadow-xl cursor-pointer transition-transform hover:scale-110 pressable"
                  label="📷"
                  onPicked={async (file) => {
                    setError("");
                    try {
                      const dataUrl = await fileToAvatarDataUrl(file);
                      setField("avatar", dataUrl);
                      setStatus("Photo selected! Click 'Save Changes' to apply.");
                    } catch (uploadError) {
                      setError(uploadError instanceof Error ? uploadError.message : "That image could not be used.");
                    }
                  }}
                />
              </div>

              {/* User Handle & Metadata */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {draft.displayName || "Unnamed Learner"}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-neutral-900 text-emerald-400 border border-neutral-700">
                    @{draft.username || "username"}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-neutral-900 text-white border border-neutral-800">
                    {board.standing.division}
                  </span>
                </div>

                <p className="text-white/80 text-sm max-w-xl leading-relaxed">
                  {draft.headline || "Frontend learner mastering modern web technologies on SkillBase."}
                </p>

                {draft.bio && (
                  <p className="text-white/60 text-xs max-w-xl line-clamp-2 italic">
                    "{draft.bio}"
                  </p>
                )}

                {/* Hero Stat Badges */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-xl bg-neutral-950 border border-neutral-800 text-white font-bold flex items-center gap-1.5">
                    <span>👑</span> Rank #{board.you.rank}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-neutral-950 border border-neutral-800 text-white font-bold flex items-center gap-1.5">
                    <span>⚡</span> {board.you.score} XP
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-neutral-950 border border-neutral-800 text-white font-bold flex items-center gap-1.5">
                    <span>🔥</span> {board.you.streak}d streak
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-neutral-950 border border-neutral-800 text-white font-bold flex items-center gap-1.5">
                    <span>📚</span> {data.completedTopics.length} lessons
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions (Log out button) */}
            <div className="flex flex-row md:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmSignOut(true)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-neutral-900 hover:bg-neutral-800 text-red-400 border border-neutral-800 transition-all flex items-center gap-2 pressable"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span>Log Out</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("edit")}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all shadow-md flex items-center gap-2 pressable"
              >
                <span>✏️</span> Edit Profile
              </button>
            </div>
          </div>
        </section>

        {/* ── PROFILE NAVIGATION TABS ── */}
        <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-4">
          {[
            { id: "overview", label: "Overview & Rank", icon: "📊" },
            { id: "courses", label: `Course Progress (${ongoingCourses.length} active · ${completedCourses.length} done)`, icon: "🎓" },
            { id: "edit", label: "Edit Profile & Username", icon: "⚙️" },
            { id: "security", label: "Security & Sessions", icon: "🔒" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-white text-black shadow-lg"
                  : "bg-neutral-900 text-white/80 hover:text-white hover:bg-neutral-800 border border-neutral-800"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ── TAB 1: OVERVIEW & LEADERBOARD RANK HUD ── */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Global Leaderboard Standing Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-black/65 backdrop-blur-2xl border border-white/10 relative overflow-hidden shadow-xl [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800/60">
                      LEADERBOARD STANDING
                    </span>
                    <span className="text-xs font-mono text-white/70">
                      Season 01 · Real-Time Rank
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {board.you.rank === 1 ? (
                      <span className="text-amber-400 flex items-center gap-2">
                        <span>👑</span> World Rank #1 Apex Grandmaster
                      </span>
                    ) : (
                      `Rank #${board.you.rank} of ${board.total} Worldwide`
                    )}
                  </h2>
                  <p className="text-white/80 text-sm mt-1">
                    You are in the <strong className="text-white font-bold">Top {Math.max(1, 100 - board.percentile)}%</strong> of active software developers across the globe.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate("/leaderboard")}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all flex items-center gap-2 pressable"
                  >
                    <span>View Arena Stage</span>
                    <span>→</span>
                  </button>
                </div>
              </div>

              {/* Rank Progress Bar & Rival Alert */}
              <div className="mt-6 pt-6 border-t border-neutral-800/80">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-white/80 mb-2">
                  <span>
                    Level {board.standing.level} <strong className="text-white">{board.standing.division}</strong> → Level {board.standing.level + 1}
                  </span>
                  <span className="text-white font-bold">{board.standing.progressPercent}% to next rank</span>
                </div>
                <div className="h-3 rounded-full bg-neutral-900 border border-neutral-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neutral-300 to-white transition-all duration-500"
                    style={{ width: `${board.standing.progressPercent}%` }}
                  />
                </div>
                <div className="mt-3 flex justify-between items-center text-xs font-mono text-white/70">
                  <span>{board.standing.pointsIntoLevel} XP in level</span>
                  {playerAhead ? (
                    <span className="text-white">
                      🎯 <strong className="text-emerald-400 font-bold">{pointsToOvertake} XP</strong> needed to pass #{playerAhead.rank} {playerAhead.name}
                    </span>
                  ) : (
                    <span className="text-amber-400 font-bold">👑 You hold the world crown!</span>
                  )}
                </div>
              </div>

              {/* Combat Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                <div className="p-4 rounded-2xl bg-black border border-neutral-800 text-center">
                  <span className="text-[11px] font-mono uppercase text-white/60 block">Total Score</span>
                  <span className="text-xl font-black text-white mt-1 block">{board.you.score} <span className="text-xs text-amber-400">XP</span></span>
                </div>
                <div className="p-4 rounded-2xl bg-black border border-neutral-800 text-center">
                  <span className="text-[11px] font-mono uppercase text-white/60 block">Lessons Completed</span>
                  <span className="text-xl font-black text-white mt-1 block">{data.completedTopics.length}</span>
                </div>
                <div className="p-4 rounded-2xl bg-black border border-neutral-800 text-center">
                  <span className="text-[11px] font-mono uppercase text-white/60 block">Daily Streak</span>
                  <span className="text-xl font-black text-white mt-1 block">🔥 {board.you.streak}d</span>
                </div>
                <div className="p-4 rounded-2xl bg-black border border-neutral-800 text-center">
                  <span className="text-[11px] font-mono uppercase text-white/60 block">Mini Projects</span>
                  <span className="text-xl font-black text-white mt-1 block">🚀 {data.projects.length}</span>
                </div>
              </div>
            </div>

            {/* Quick Summary of Course Learning */}
            <div className="p-6 sm:p-8 rounded-3xl bg-black/65 backdrop-blur-2xl border border-white/10 shadow-xl [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>📚</span> Current Learning Roadmap
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab("courses")}
                  className="text-xs font-mono font-bold text-white hover:text-emerald-400 transition-colors"
                >
                  Manage All Courses →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-black border border-neutral-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xl shrink-0">
                    🚀
                  </div>
                  <div>
                    <span className="text-xs font-mono text-white/60 block">In Progress</span>
                    <strong className="text-lg font-bold text-white">{ongoingCourses.length} Courses</strong>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black border border-neutral-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xl shrink-0">
                    🏆
                  </div>
                  <div>
                    <span className="text-xs font-mono text-white/60 block">Fully Completed</span>
                    <strong className="text-lg font-bold text-white">{completedCourses.length} Courses</strong>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black border border-neutral-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-xl shrink-0">
                    🎯
                  </div>
                  <div>
                    <span className="text-xs font-mono text-white/60 block">Quiz Accuracy</span>
                    <strong className="text-lg font-bold text-white">
                      {data.quizAttempts > 0 ? `${Math.round((data.quizCorrect / data.quizAttempts) * 100)}%` : "100%"}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: COURSE PROGRESS (COMPLETED & ONGOING) ── */}
        {activeTab === "courses" && (
          <div className="space-y-6">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#0a0a0a] border border-neutral-800">
              <div className="flex gap-2">
                {[
                  { id: "ongoing", label: `Ongoing Courses (${ongoingCourses.length})` },
                  { id: "completed", label: `Completed Courses (${completedCourses.length})` },
                  { id: "all", label: `All 40+ Catalog (${courseStats.length})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCourseFilter(f.id as typeof courseFilter)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                      courseFilter === f.id
                        ? "bg-white text-black shadow-md"
                        : "bg-black text-white/80 hover:text-white border border-neutral-800"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono text-white/60">
                {courseFilter === "ongoing"
                  ? `${ongoingCourses.length} active tracks`
                  : courseFilter === "completed"
                  ? `${completedCourses.length} finished tracks`
                  : "40+ comprehensive tutorials"}
              </span>
            </div>

            {/* ONGOING COURSES SECTION */}
            {courseFilter === "ongoing" && (
              <div className="space-y-4">
                {ongoingCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ongoingCourses.map(({ course, completedCount, totalTopics, progressPercent, nextTopic }) => (
                      <div
                        key={course.id}
                        className="p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-700 transition-all flex flex-col justify-between shadow-lg"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl p-2 rounded-xl bg-neutral-900 border border-neutral-800">
                                {course.icon}
                              </span>
                              <div>
                                <h4 className="font-bold text-white text-lg">{course.label}</h4>
                                <span className="text-xs text-white/60 font-mono">
                                  {completedCount} of {totalTopics} lessons finished
                                </span>
                              </div>
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-neutral-900 text-white border border-neutral-700">
                              {progressPercent}%
                            </span>
                          </div>

                          {/* Progress Track */}
                          <div className="h-2.5 rounded-full bg-neutral-900 border border-neutral-800 overflow-hidden my-3">
                            <div
                              className="h-full transition-all duration-500 rounded-full"
                              style={{ width: `${progressPercent}%`, backgroundColor: course.color || "#ffffff" }}
                            />
                          </div>

                          <div className="text-xs text-white/70 font-mono">
                            Next: <span className="text-white font-semibold">{nextTopic.label}</span>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-neutral-900 flex justify-end">
                          <button
                            type="button"
                            onClick={() => navigate(nextTopic.path)}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all flex items-center gap-1.5 pressable shadow-md"
                          >
                            <span>Continue Lesson</span>
                            <span>→</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-10 rounded-3xl bg-[#0a0a0a] border border-neutral-800 text-center space-y-4">
                    <span className="text-4xl block">🚀</span>
                    <h4 className="text-xl font-bold text-white">No Courses Currently in Progress</h4>
                    <p className="text-white/80 text-sm max-w-md mx-auto">
                      Choose any tutorial from our catalog to launch interactive code practices, complete quizzes, and level up your developer profile.
                    </p>
                    <div className="flex justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => navigate("/html/home")}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all"
                      >
                        Start HTML Course →
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate("/javascript/home")}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-neutral-900 text-white hover:bg-neutral-800 border border-neutral-700 transition-all"
                      >
                        Start JavaScript →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* COMPLETED COURSES SECTION */}
            {courseFilter === "completed" && (
              <div className="space-y-4">
                {completedCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {completedCourses.map(({ course, totalTopics }) => (
                      <div
                        key={course.id}
                        className="p-6 rounded-2xl bg-[#0a0a0a] border border-amber-500/40 relative shadow-xl flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl p-2 rounded-xl bg-neutral-900 border border-neutral-800">
                              {course.icon}
                            </span>
                            <div>
                              <h4 className="font-bold text-white text-lg">{course.label}</h4>
                              <span className="text-xs text-amber-300 font-mono font-bold flex items-center gap-1">
                                <span>🏆</span> 100% Completed · {totalTopics} Lessons Mastered
                              </span>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-400 text-black shadow-md">
                            VERIFIED
                          </span>
                        </div>

                        <div className="mt-4 pt-4 border-t border-neutral-900 flex justify-between items-center">
                          <span className="text-xs font-mono text-white/60">Certificate Ready</span>
                          <button
                            type="button"
                            onClick={() => navigate(`/${course.id}/home`)}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 transition-all"
                          >
                            Review Course →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-10 rounded-3xl bg-[#0a0a0a] border border-neutral-800 text-center space-y-3">
                    <span className="text-4xl block">🎓</span>
                    <h4 className="text-xl font-bold text-white">No Fully Completed Courses Yet</h4>
                    <p className="text-white/80 text-sm max-w-md mx-auto">
                      Complete all lessons and quizzes in a course track to earn your completion badge and boost your global leaderboard standing.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCourseFilter("ongoing")}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all mt-2"
                    >
                      View In-Progress Tracks
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ALL COURSES CATALOG PREVIEW */}
            {courseFilter === "all" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {courseStats.map(({ course, completedCount, totalTopics, progressPercent }) => (
                  <div
                    key={course.id}
                    onClick={() => navigate(`/${course.id}/home`)}
                    className="p-4 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-600 transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-2xl block mb-2">{course.icon}</span>
                      <h4 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors">
                        {course.label}
                      </h4>
                      <span className="text-[11px] text-white/60 font-mono block mt-0.5">
                        {completedCount}/{totalTopics} lessons ({progressPercent}%)
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-neutral-900 overflow-hidden mt-3">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${progressPercent}%`, backgroundColor: course.color || "#ffffff" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 3: EDIT PROFILE & CHANGE USERNAME ── */}
        {activeTab === "edit" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: Avatar Studio */}
            <div className="p-6 sm:p-8 rounded-3xl bg-black/65 backdrop-blur-2xl border border-white/10 space-y-6 [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                  AVATAR STUDIO
                </span>
                <h3 className="text-xl font-black text-white mt-1">Profile Picture</h3>
                <p className="text-white/70 text-xs mt-1">Upload a custom photo or choose a preset avatar.</p>
              </div>

              {/* Current Preview */}
              <div className="flex flex-col items-center p-6 rounded-2xl bg-black border border-neutral-800 text-center">
                <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-neutral-700 bg-neutral-900 flex items-center justify-center mb-3">
                  <Avatar name={draft.displayName} avatar={draft.avatar} size="xl" className="w-full h-full object-cover" />
                </div>
                <span className="text-white font-bold text-sm">{draft.displayName}</span>
                <span className="text-xs font-mono text-emerald-400">@{draft.username}</span>

                <div className="flex gap-2 mt-4">
                  <AvatarUploadButton
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 transition-all cursor-pointer"
                    label="Upload Photo"
                    onPicked={async (file) => {
                      setError("");
                      try {
                        const dataUrl = await fileToAvatarDataUrl(file);
                        setField("avatar", dataUrl);
                        setStatus("Custom photo chosen. Click Save below to apply.");
                      } catch (uploadError) {
                        setError(uploadError instanceof Error ? uploadError.message : "That image could not be used.");
                      }
                    }}
                  />
                  {draft.avatar && (
                    <button
                      type="button"
                      onClick={() => setField("avatar", "")}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-neutral-900 text-white/80 hover:text-white border border-neutral-800 transition-all"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {/* Preset Avatars */}
              <div>
                <span className="text-xs font-mono font-bold text-white/80 block mb-2">Preset Avatars:</span>
                <div className="grid grid-cols-4 gap-2">
                  {presetAvatars.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setField("avatar", preset.svg)}
                      className={`p-2.5 rounded-xl border text-xl flex flex-col items-center justify-center transition-all ${
                        draft.avatar === preset.svg
                          ? "border-white bg-white/10"
                          : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
                      }`}
                      title={preset.label}
                    >
                      <span>{preset.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 2 Columns: Identity, Username, Bio */}
            <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-black/65 backdrop-blur-2xl border border-white/10 space-y-6 [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                  IDENTITY & USERNAME
                </span>
                <h3 className="text-xl font-black text-white mt-1">Personal Details</h3>
                <p className="text-white/70 text-xs mt-1">Configure your public handle, display name, and bio.</p>
              </div>

              <div className="space-y-4">
                {/* USERNAME FIELD */}
                <div>
                  <label className="block text-xs font-mono font-bold text-white mb-1.5">
                    Username Handle (@) <span className="text-emerald-400">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-white/60 font-mono text-sm">@</span>
                    <input
                      type="text"
                      value={draft.username}
                      onChange={(e) => handleUsernameChange(e.target.value)}
                      placeholder="username"
                      maxLength={30}
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white font-mono text-sm focus:border-white focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <span className="text-[11px] font-mono text-white/60 mt-1 block">
                    Use lowercase letters, numbers, and underscores (e.g. @{draft.username || "coder"})
                  </span>
                </div>

                {/* DISPLAY NAME & EMAIL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5">
                      Display Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={draft.displayName}
                      onChange={(e) => setField("displayName", e.target.value)}
                      placeholder="Your Full Name"
                      maxLength={40}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5">
                      Email Address <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="email"
                      value={draft.email}
                      onChange={(e) => setField("email", e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* PRONOUNS & LOCATION */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5">
                      Pronouns
                    </label>
                    <input
                      type="text"
                      value={draft.pronouns}
                      onChange={(e) => setField("pronouns", e.target.value)}
                      placeholder="they/them, she/her, he/him"
                      maxLength={20}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5">
                      Location / Region
                    </label>
                    <input
                      type="text"
                      value={draft.location}
                      onChange={(e) => setField("location", e.target.value)}
                      placeholder="e.g. San Francisco, Tokyo, Berlin"
                      maxLength={40}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* HEADLINE */}
                <div>
                  <label className="block text-xs font-mono font-bold text-white mb-1.5">
                    Developer Headline
                  </label>
                  <input
                    type="text"
                    value={draft.headline}
                    onChange={(e) => setField("headline", e.target.value)}
                    placeholder="Full-Stack Developer building performant web apps"
                    maxLength={70}
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                  />
                  <span className="text-[11px] font-mono text-white/60 mt-1 block">
                    {draft.headline.length}/70 characters
                  </span>
                </div>

                {/* BIO */}
                <div>
                  <label className="block text-xs font-mono font-bold text-white mb-1.5">
                    Bio & Learning Objectives
                  </label>
                  <textarea
                    value={draft.bio}
                    onChange={(e) => setField("bio", e.target.value.slice(0, bioLimit))}
                    placeholder="Tell the community what software projects you are currently building..."
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors resize-none"
                  />
                  <span className="text-[11px] font-mono text-white/60 mt-1 block">
                    {draft.bio.length}/{bioLimit} characters
                  </span>
                </div>

                {/* FAVORITE COURSE */}
                <div>
                  <label className="block text-xs font-mono font-bold text-white mb-1.5">
                    Primary Favorite Track
                  </label>
                  <select
                    value={draft.favoriteCourse}
                    onChange={(e) => setField("favoriteCourse", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                  >
                    <option value="">Select primary course</option>
                    {courseOptions().map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Status / Error feedback */}
              {status && (
                <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-xs font-mono">
                  {status}
                </div>
              )}
              {error && (
                <div className="p-3 rounded-xl bg-red-950/80 border border-red-800 text-red-400 text-xs font-mono">
                  {error}
                </div>
              )}

              {/* Save Button */}
              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-900">
                <button
                  type="button"
                  onClick={() => {
                    setDraft(original);
                    setError("");
                    setStatus("");
                  }}
                  disabled={!isDirty}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white/70 hover:text-white disabled:opacity-40 transition-colors"
                >
                  Discard Changes
                </button>
                <button
                  type="button"
                  onClick={save}
                  disabled={!isDirty}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 disabled:opacity-40 transition-all shadow-lg pressable"
                >
                  Save Profile Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 4: SECURITY & SESSIONS (LOGOUT & ACCOUNTS) ── */}
        {activeTab === "security" && (
          <div className="space-y-6">
            
            {/* Active Account / Logout Session Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-black/65 backdrop-blur-2xl border border-white/10 space-y-6 [box-shadow:inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                  ACTIVE SESSION
                </span>
                <h3 className="text-xl font-black text-white mt-1">Account & Sign Out</h3>
                <p className="text-white/70 text-xs mt-1">Manage active logins and securely sign out of this browser.</p>
              </div>

              <div className="p-4 rounded-2xl bg-black border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar name={user.displayName} avatar={user.avatar} size="md" />
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-white font-bold">{user.displayName}</strong>
                      <span className="px-2 py-0.2 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                        Active
                      </span>
                    </div>
                    <div className="text-xs font-mono text-white/60">
                      @{user.username || "learner"} · {user.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmSignOut(true)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-red-950 hover:bg-red-900 text-red-300 border border-red-800 transition-all flex items-center gap-2 pressable"
                  >
                    <span>Log Out</span>
                  </button>
                </div>
              </div>

              {/* Other Accounts on this Device */}
              {otherAccounts.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-neutral-900">
                  <span className="text-xs font-mono text-white/80 block">Other accounts saved on this device:</span>
                  <div className="space-y-2">
                    {otherAccounts.map((acc) => (
                      <div
                        key={acc.id}
                        className="p-3 rounded-xl bg-black border border-neutral-800 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2.5">
                          <Avatar name={acc.displayName} avatar={acc.avatar} size="sm" />
                          <div>
                            <span className="text-white font-bold text-sm block leading-none">{acc.displayName}</span>
                            <span className="text-[11px] text-white/60 font-mono">@{acc.username || "learner"}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => switchAccount(acc.id)}
                            className="px-3 py-1 rounded-lg text-xs font-bold bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 transition-all"
                          >
                            Switch
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(acc.id)}
                            className="p-1 rounded-lg text-xs text-neutral-500 hover:text-red-400 transition-colors"
                            title="Remove account from device"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 transition-all"
                >
                  + Add Another Account
                </Link>
                {accounts.length > 1 && (
                  <button
                    type="button"
                    onClick={handleLogoutAll}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-400 hover:text-white transition-colors"
                  >
                    Log out of all accounts
                  </button>
                )}
              </div>
            </div>

            {/* Change Password Form */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-neutral-800 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                  SECURITY CREDENTIALS
                </span>
                <h3 className="text-xl font-black text-white mt-1">Change Password</h3>
                <p className="text-white/70 text-xs mt-1">Keep your account secure with an updated password.</p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void savePassword();
                }}
                className="space-y-4 max-w-md"
              >
                <div>
                  <label className="block text-xs font-mono font-bold text-white mb-1.5">
                    Current Password
                  </label>
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={passwords.current}
                    onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5">
                      New Password
                    </label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      value={passwords.next}
                      onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      value={passwords.confirm}
                      onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:border-white focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {passwordStatus && (
                  <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-xs font-mono">
                    {passwordStatus}
                  </div>
                )}
                {passwordError && (
                  <div className="p-3 rounded-xl bg-red-950/80 border border-red-800 text-red-400 text-xs font-mono">
                    {passwordError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!passwords.current || !passwords.next}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-neutral-200 disabled:opacity-40 transition-all shadow-md pressable"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ── LOGOUT CONFIRMATION MODAL ── */}
        {confirmSignOut && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
            onClick={() => setConfirmSignOut(false)}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-neutral-950 border border-neutral-800 p-6 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-black text-white">Log out of @{draft.username}?</h3>
              <p className="text-white/70 text-sm mt-2 leading-relaxed">
                You can sign back in at any time with your username/email and password. Your progress and ranking stay saved in this browser.
              </p>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setConfirmSignOut(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white/80 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg transition-all"
                >
                  Confirm Log Out
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── DELETE ACCOUNT CONFIRMATION MODAL ── */}
        {confirmDeleteId && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
            onClick={() => setConfirmDeleteId(null)}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-neutral-950 border border-neutral-800 p-6 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-black text-white">Remove account from device?</h3>
              <p className="text-white/70 text-sm mt-2 leading-relaxed">
                This removes the credentials and progress for this account from your browser storage.
              </p>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white/80 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteAccount(confirmDeleteId);
                    setConfirmDeleteId(null);
                  }}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg transition-all"
                >
                  Remove Account
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </AccountShell>
  );
}
