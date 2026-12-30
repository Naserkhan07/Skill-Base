import { courses } from "../data/navigation";
import { useAuth } from "./AuthContext";
import { useLearner } from "./LearnerContext";
import { AuthUser, LearnerSnapshot, readAccounts, readLearnerSnapshot, toAuthUser } from "./accountStore";

// ─── Points from real progress ────────────────────────────────────────────────
export const scoreWeights = {
  completedTopic: 12,
  quizCorrect: 6,
  quizAttempt: 1,
  project: 25,
  streakDay: 9,
  activeDay: 3,
  bookmark: 2,
} as const;

export const scoreBreakdownLabels: Record<keyof typeof scoreWeights, string> = {
  completedTopic: "Lessons completed",
  quizCorrect: "Correct quiz answers",
  quizAttempt: "Quizzes attempted",
  project: "Mini projects shipped",
  streakDay: "Current streak days",
  activeDay: "Total active days",
  bookmark: "Bookmarked lessons",
};

export interface LearnerStats {
  completed: number;
  quizCorrect: number;
  quizAttempts: number;
  projects: number;
  streak: number;
  activeDays: number;
  bookmarks: number;
  score: number;
  contributions: { key: keyof typeof scoreWeights; count: number; points: number }[];
}

export function currentStreak(activeDays: string[]): number {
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

export function computeStats(snapshot: LearnerSnapshot): LearnerStats {
  const completed = snapshot.completedTopics.length;
  const quizCorrect = snapshot.quizCorrect;
  const quizAttempts = snapshot.quizAttempts;
  const projects = snapshot.projects.length;
  const streak = Math.min(currentStreak(snapshot.activeDays), 30);
  const activeDays = snapshot.activeDays.length;
  const bookmarks = snapshot.bookmarkedTopics.length;

  const contributions: { key: keyof typeof scoreWeights; count: number; points: number }[] = [
    { key: "completedTopic", count: completed, points: completed * scoreWeights.completedTopic },
    { key: "quizCorrect", count: quizCorrect, points: quizCorrect * scoreWeights.quizCorrect },
    { key: "quizAttempt", count: quizAttempts, points: quizAttempts * scoreWeights.quizAttempt },
    { key: "project", count: projects, points: projects * scoreWeights.project },
    { key: "streakDay", count: streak, points: streak * scoreWeights.streakDay },
    { key: "activeDay", count: activeDays, points: activeDays * scoreWeights.activeDay },
    { key: "bookmark", count: bookmarks, points: bookmarks * scoreWeights.bookmark },
  ];

  return {
    completed,
    quizCorrect,
    quizAttempts,
    projects,
    streak,
    activeDays,
    bookmarks,
    score: contributions.reduce((total, entry) => total + entry.points, 0),
    contributions,
  };
}

// ─── Global level ladder ──────────────────────────────────────────────────────
// A single ladder shared by every learner everywhere. Score decides the level.
export const levelThresholds = [
  0, 12, 28, 48, 72, 100, 135, 175, 220, 270, 325, 385, 450, 520, 595, 675, 760, 850, 950, 1060, 1200,
];

export const divisionLadder: { division: string; from: number; to: number }[] = [
  { division: "Bronze", from: 1, to: 4 },
  { division: "Silver", from: 5, to: 8 },
  { division: "Gold", from: 9, to: 12 },
  { division: "Platinum", from: 13, to: 16 },
  { division: "Diamond", from: 17, to: 19 },
  { division: "Master", from: 20, to: levelThresholds.length },
];

export const maxLevel = levelThresholds.length;

export function levelFor(score: number): number {
  let level = 1;
  levelThresholds.forEach((threshold, index) => {
    if (score >= threshold) level = index + 1;
  });
  return level;
}

export function divisionFor(level: number): string {
  return divisionLadder.find((step) => level >= step.from && level <= step.to)?.division ?? "Bronze";
}

export interface LevelStanding {
  level: number;
  division: string;
  pointsIntoLevel: number;
  pointsToNextLevel: number;
  progressPercent: number;
}

export function levelStanding(score: number): LevelStanding {
  const level = levelFor(score);
  const floor = levelThresholds[level - 1];
  const ceiling = levelThresholds[level] ?? null;
  const pointsIntoLevel = score - floor;
  const span = ceiling === null ? Math.max(score - floor, 1) : ceiling - floor;
  return {
    level,
    division: divisionFor(level),
    pointsIntoLevel,
    pointsToNextLevel: ceiling === null ? 0 : Math.max(ceiling - score, 0),
    progressPercent: ceiling === null ? 100 : Math.round((pointsIntoLevel / span) * 100),
  };
}

// ─── The global field ─────────────────────────────────────────────────────────
// A fixed, deterministic roster. The same curve is used everywhere, so a
// position only ever moves when the learner's own progress moves.
const globalScoreLadder = [
  1200, 780, 540, 400, 320, 268, 232, 205, 184, 167,
  153, 141, 131, 122, 114, 107, 100, 94, 88, 83,
  78, 73, 69, 65, 61, 57, 54, 51, 48, 45,
  42, 39, 36, 33, 30, 27, 24, 21, 18, 15,
  12, 9, 6, 4, 2, 1, 0, 0,
];

const globalNames = [
  "Amara", "Rohan", "Lena", "Diego", "Yuki", "Nadia", "Tobias", "Grace", "Mateo", "Ines",
  "Kofi", "Sofia", "Lukas", "Priya", "Omar", "Elena", "Noah", "Aisha", "Felix", "Mia",
  "Hana", "Jonas", "Zara", "Pablo", "Nina", "Kai", "Leila", "Marco", "Freya", "Arjun",
  "Selin", "Tomas", "Ivy", "Bilal", "Anouk", "Dario", "Rin", "Cato", "Mei", "Jonas",
  "Alba", "Nabil", "Tove", "Ravi", "Esme", "Lucian", "Sana", "Otto",
];

const globalRegions = [
  "IN", "US", "DE", "BR", "JP", "NG", "GB", "ES", "NG", "FR",
  "GH", "PT", "PL", "IN", "AE", "RO", "CA", "PK", "SE", "AU",
  "KR", "DE", "ID", "MX", "NL", "SG", "MA", "IT", "DK", "IN",
  "TR", "CZ", "IE", "BD", "BE", "AR", "JP", "ZA", "CN", "NO",
  "ES", "EG", "FI", "IN", "NZ", "HR", "KE", "CH",
];

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const globalDisciplines = [
  "Full-Stack Web",
  "Python & AI",
  "Systems & C++",
  "Databases & Cloud",
  "React & Next.js",
  "Machine Learning",
  "Cybersecurity",
  "Backend Architecture",
];

const globalBadges = [
  "Apex Titan",
  "Code Architect",
  "Algorithm Master",
  "Fast Solver",
  "Bug Hunter",
  "Polyglot Pro",
  "Streak Champion",
];

export interface BoardEntry {
  id: string;
  name: string;
  region: string;
  avatar: string;
  headline: string;
  isYou: boolean;
  isLocal: boolean;
  score: number;
  level: number;
  division: string;
  rank: number;
  lessons: number;
  projects: number;
  streak: number;
  discipline: string;
  badge: string;
}

export interface GlobalBoard {
  entries: BoardEntry[];
  you: BoardEntry;
  yourStats: LearnerStats;
  standing: LevelStanding;
  total: number;
  ahead: number;
  percentile: number;
  localTop: boolean;
  highestLevelOnBoard: number;
}

function globalEntry(score: number, index: number): Omit<BoardEntry, "rank" | "level" | "division"> {
  const name = globalNames[index % globalNames.length];
  const region = globalRegions[index % globalRegions.length];
  const lessons = Math.max(0, Math.round(score / 13));
  const discipline = globalDisciplines[index % globalDisciplines.length];
  const badge = globalBadges[index % globalBadges.length];
  return {
    id: `global-${index}`,
    name,
    region,
    avatar: "",
    headline: `Level ${levelFor(score)} · ${discipline}`,
    isYou: false,
    isLocal: false,
    score,
    lessons,
    projects: lessons > 34 ? 2 : lessons > 13 ? 1 : 0,
    streak: Math.max(0, Math.round(lessons / 11)),
    discipline,
    badge,
  };
}

function headlineFor(user: Pick<AuthUser, "headline" | "favoriteCourse">, isYou: boolean) {
  if (user.headline) return user.headline;
  if (user.favoriteCourse) {
    const course = courses.find((item) => item.id === user.favoriteCourse);
    return course ? `${course.label} Track` : `${user.favoriteCourse} Track`;
  }
  return isYou ? "Active Challenger" : "Local Learner";
}

export function buildGlobalBoard(currentUser: AuthUser | null, currentSnapshot: LearnerSnapshot, otherAccounts: AuthUser[]): GlobalBoard {
  const yourStats = computeStats(currentSnapshot);
  const yourDiscipline = currentUser?.favoriteCourse
    ? courses.find((c) => c.id === currentUser.favoriteCourse)?.label || "Full-Stack Web"
    : "Full-Stack Web";
  const yourBadge = yourStats.score >= 500 ? "Grandmaster Elite" : yourStats.score >= 200 ? "Rising Star" : "Challenger";

  const yourEntry: Omit<BoardEntry, "rank" | "level" | "division"> = currentUser
    ? {
        id: currentUser.id,
        name: currentUser.displayName,
        region: "This Device",
        avatar: currentUser.avatar,
        headline: headlineFor(currentUser, true),
        isYou: true,
        isLocal: true,
        score: yourStats.score,
        lessons: yourStats.completed,
        projects: yourStats.projects,
        streak: yourStats.streak,
        discipline: yourDiscipline,
        badge: yourBadge,
      }
    : {
        id: "guest",
        name: "You (guest)",
        region: "This Device",
        avatar: "",
        headline: "Learning without an account",
        isYou: true,
        isLocal: true,
        score: yourStats.score,
        lessons: yourStats.completed,
        projects: yourStats.projects,
        streak: yourStats.streak,
        discipline: yourDiscipline,
        badge: yourBadge,
      };

  const localEntries: Omit<BoardEntry, "rank" | "level" | "division">[] = otherAccounts
    .filter((account) => account.id !== currentUser?.id)
    .map((account) => {
      const stats = computeStats(readLearnerSnapshot(account.id));
      return {
        id: account.id,
        name: account.displayName,
        region: "This Device",
        avatar: account.avatar,
        headline: headlineFor(account, false),
        isYou: false,
        isLocal: true,
        score: stats.score,
        lessons: stats.completed,
        projects: stats.projects,
        streak: stats.streak,
        discipline: "Local Track",
        badge: "Local Competitor",
      };
    });

  const roster = [...globalScoreLadder.map(globalEntry), ...localEntries, yourEntry];
  const ordered = roster
    .sort((first, second) => second.score - first.score || first.name.localeCompare(second.name))
    .map((entry, index) => {
      const level = levelFor(entry.score);
      return { ...entry, rank: index + 1, level, division: divisionFor(level) };
    });

  const you = ordered.find((entry) => entry.isYou) ?? ordered[ordered.length - 1];
  const ahead = ordered.filter((entry) => entry.score > you.score).length;

  return {
    entries: ordered,
    you,
    yourStats,
    standing: levelStanding(you.score),
    total: ordered.length,
    ahead,
    percentile: Math.round((ahead / Math.max(ordered.length - 1, 1)) * 100),
    localTop: !ordered.some((entry) => entry.isLocal && !entry.isYou && entry.score > you.score),
    highestLevelOnBoard: Math.max(...ordered.map((entry) => entry.level)),
  };
}

export function useLeaderboard(): GlobalBoard {
  const { user } = useAuth();
  const { data } = useLearner();
  return buildGlobalBoard(user, data, readAccounts().map(toAuthUser));
}

export function courseOptions() {
  return courses.map((course) => ({ id: course.id, label: course.label }));
}
