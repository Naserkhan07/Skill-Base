import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

export interface LearnerProject {
  id: string;
  title: string;
  courseId: string;
  topicPath: string;
  reflection: string;
  createdAt: string;
}

export interface LearnerData {
  visitedTopics: string[];
  completedTopics: string[];
  bookmarkedTopics: string[];
  reviewTopics: string[];
  reviewDueAt: Record<string, string>;
  reviewIntervalsDays: Record<string, number>;
  activeDays: string[];
  quizAttempts: number;
  quizCorrect: number;
  projects: LearnerProject[];
  lastVisitedTopic: string;
}

interface LearnerContextValue {
  data: LearnerData;
  visitTopic: (path: string) => void;
  toggleCompleted: (path: string) => void;
  toggleBookmark: (path: string) => void;
  recordQuiz: (path: string, score: number, total: number) => void;
  addProject: (project: Omit<LearnerProject, "id" | "createdAt">) => void;
  removeProject: (id: string) => void;
}

const emptyLearnerData: LearnerData = {
  visitedTopics: [],
  completedTopics: [],
  bookmarkedTopics: [],
  reviewTopics: [],
  reviewDueAt: {},
  reviewIntervalsDays: {},
  activeDays: [],
  quizAttempts: 0,
  quizCorrect: 0,
  projects: [],
  lastVisitedTopic: "",
};

function loadLearnerData(storageKey: string): LearnerData {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return emptyLearnerData;
    return { ...emptyLearnerData, ...JSON.parse(saved) } as LearnerData;
  } catch {
    return emptyLearnerData;
  }
}

const LearnerContext = createContext<LearnerContextValue | null>(null);

export function LearnerProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const storageKey = user ? `no-learning-progress-v1:${user.id}` : "no-learning-progress-v1:guest";
  const [activeStorageKey, setActiveStorageKey] = useState(storageKey);
  const [data, setData] = useState(() => loadLearnerData(storageKey));

  useEffect(() => {
    if (activeStorageKey === storageKey) return;
    setData(loadLearnerData(storageKey));
    setActiveStorageKey(storageKey);
  }, [activeStorageKey, storageKey]);

  useEffect(() => {
    if (activeStorageKey !== storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      // The app remains usable when browser storage is unavailable.
    }
  }, [activeStorageKey, data, storageKey]);

  const visitTopic = (path: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setData((current) => ({
      ...current,
      visitedTopics: current.visitedTopics.includes(path) ? current.visitedTopics : [...current.visitedTopics, path],
      activeDays: current.activeDays.includes(today) ? current.activeDays : [...current.activeDays, today].slice(-365),
      lastVisitedTopic: path,
    }));
  };

  const toggleCompleted = (path: string) => {
    setData((current) => ({
      ...current,
      completedTopics: current.completedTopics.includes(path)
        ? current.completedTopics.filter((topic) => topic !== path)
        : [...current.completedTopics, path],
    }));
  };

  const toggleBookmark = (path: string) => {
    setData((current) => ({
      ...current,
      bookmarkedTopics: current.bookmarkedTopics.includes(path)
        ? current.bookmarkedTopics.filter((topic) => topic !== path)
        : [...current.bookmarkedTopics, path],
    }));
  };

  const recordQuiz = (path: string, score: number, total: number) => {
    setData((current) => {
      const reviewTopics = score === total
        ? current.reviewTopics.filter((topic) => topic !== path)
        : current.reviewTopics.includes(path) ? current.reviewTopics : [...current.reviewTopics, path];
      const reviewIntervalsDays = { ...current.reviewIntervalsDays };
      const reviewDueAt = { ...current.reviewDueAt };

      if (score === total) {
        delete reviewIntervalsDays[path];
        delete reviewDueAt[path];
      } else {
        const interval = reviewIntervalsDays[path] ? Math.min(reviewIntervalsDays[path] * 2, 30) : 1;
        reviewIntervalsDays[path] = interval;
        reviewDueAt[path] = new Date(Date.now() + interval * 86_400_000).toISOString();
      }

      return {
        ...current,
        quizAttempts: current.quizAttempts + 1,
        quizCorrect: current.quizCorrect + score,
        reviewTopics,
        reviewDueAt,
        reviewIntervalsDays,
      };
    });
  };

  const addProject = (project: Omit<LearnerProject, "id" | "createdAt">) => {
    setData((current) => ({
      ...current,
      projects: [{ ...project, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, createdAt: new Date().toISOString() }, ...current.projects],
    }));
  };

  const removeProject = (id: string) => {
    setData((current) => ({ ...current, projects: current.projects.filter((project) => project.id !== id) }));
  };

  return (
    <LearnerContext.Provider value={{ data, visitTopic, toggleCompleted, toggleBookmark, recordQuiz, addProject, removeProject }}>
      {children}
    </LearnerContext.Provider>
  );
}

export function useLearner(): LearnerContextValue {
  const learner = useContext(LearnerContext);
  if (!learner) throw new Error("useLearner must be used within LearnerProvider");
  return learner;
}