export const accountsStorageKey = "no-local-accounts-v1";
export const activeAccountKey = "no-active-account-v1";
export const guestProgressKey = "no-learning-progress-v1:guest";

export function progressStorageKey(userId: string): string {
  return `no-learning-progress-v1:${userId}`;
}

export interface UserProfile {
  avatar: string;
  pronouns: string;
  headline: string;
  bio: string;
  location: string;
  website: string;
  skills: string[];
  goals: string;
  favoriteCourse: string;
}

export const emptyProfile: UserProfile = {
  avatar: "",
  pronouns: "",
  headline: "",
  bio: "",
  location: "",
  website: "",
  skills: [],
  goals: "",
  favoriteCourse: "",
};

export interface AuthUser {
  id: string;
  displayName: string;
  username: string;
  email: string;
  createdAt: string;
  avatar: string;
  pronouns: string;
  headline: string;
  bio: string;
  location: string;
  website: string;
  skills: string[];
  goals: string;
  favoriteCourse: string;
}

export interface AccountRecord extends AuthUser {
  salt: string;
  verifier: string;
}

export interface LearnerSnapshot {
  completedTopics: string[];
  visitedTopics: string[];
  bookmarkedTopics: string[];
  reviewTopics: string[];
  activeDays: string[];
  quizAttempts: number;
  quizCorrect: number;
  projects: unknown[];
}

export const emptyLearnerSnapshot: LearnerSnapshot = {
  completedTopics: [],
  visitedTopics: [],
  bookmarkedTopics: [],
  reviewTopics: [],
  activeDays: [],
  quizAttempts: 0,
  quizCorrect: 0,
  projects: [],
};

function sanitizeProfile(input: Partial<UserProfile> | undefined): UserProfile {
  if (!input) return { ...emptyProfile };
  return {
    avatar: typeof input.avatar === "string" ? input.avatar : "",
    pronouns: typeof input.pronouns === "string" ? input.pronouns : "",
    headline: typeof input.headline === "string" ? input.headline : "",
    bio: typeof input.bio === "string" ? input.bio : "",
    location: typeof input.location === "string" ? input.location : "",
    website: typeof input.website === "string" ? input.website : "",
    skills: Array.isArray(input.skills) ? input.skills.filter((skill): skill is string => typeof skill === "string") : [],
    goals: typeof input.goals === "string" ? input.goals : "",
    favoriteCourse: typeof input.favoriteCourse === "string" ? input.favoriteCourse : "",
  };
}

export function readAccounts(): AccountRecord[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(accountsStorageKey) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((entry): entry is Record<string, unknown> => Boolean(entry) && typeof entry === "object")
      .map((entry) => {
        const displayName = String(entry.displayName ?? "");
        const fallbackUsername = displayName
          ? displayName.toLowerCase().replace(/[^a-z0-9_]/g, "")
          : "learner";
        const username = String(entry.username || fallbackUsername || "learner");
        return {
          id: String(entry.id ?? ""),
          displayName,
          username,
          email: String(entry.email ?? ""),
          createdAt: String(entry.createdAt ?? ""),
          salt: String(entry.salt ?? ""),
          verifier: String(entry.verifier ?? ""),
          ...sanitizeProfile(entry as Partial<UserProfile>),
        };
      })
      .filter((account) => Boolean(account.id));
  } catch {
    return [];
  }
}

export function writeAccounts(accounts: AccountRecord[]): boolean {
  try {
    localStorage.setItem(accountsStorageKey, JSON.stringify(accounts));
    return true;
  } catch {
    return false;
  }
}

export function toAuthUser(account: AccountRecord): AuthUser {
  return {
    id: account.id,
    displayName: account.displayName,
    username: account.username || (account.displayName ? account.displayName.toLowerCase().replace(/[^a-z0-9_]/g, "") : "learner"),
    email: account.email,
    createdAt: account.createdAt,
    avatar: account.avatar,
    pronouns: account.pronouns,
    headline: account.headline,
    bio: account.bio,
    location: account.location,
    website: account.website,
    skills: account.skills,
    goals: account.goals,
    favoriteCourse: account.favoriteCourse,
  };
}

export function readLearnerSnapshot(userId: string | null): LearnerSnapshot {
  try {
    const saved = localStorage.getItem(userId ? progressStorageKey(userId) : guestProgressKey);
    if (!saved) return { ...emptyLearnerSnapshot };
    const parsed = JSON.parse(saved) as Partial<LearnerSnapshot>;
    return {
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      visitedTopics: Array.isArray(parsed.visitedTopics) ? parsed.visitedTopics : [],
      bookmarkedTopics: Array.isArray(parsed.bookmarkedTopics) ? parsed.bookmarkedTopics : [],
      reviewTopics: Array.isArray(parsed.reviewTopics) ? parsed.reviewTopics : [],
      activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
      quizAttempts: Number(parsed.quizAttempts) || 0,
      quizCorrect: Number(parsed.quizCorrect) || 0,
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    };
  } catch {
    return { ...emptyLearnerSnapshot };
  }
}
