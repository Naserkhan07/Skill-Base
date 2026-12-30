import { createContext, useContext, useState } from "react";
import {
  activeAccountKey,
  AccountRecord,
  AuthUser,
  readAccounts,
  toAuthUser,
  UserProfile,
  writeAccounts,
} from "./accountStore";

const passwordIterations = 310_000;

export type { AuthUser, UserProfile };
export { emptyProfile } from "./accountStore";

export interface ProfileUpdate {
  displayName?: string;
  username?: string;
  email?: string;
  avatar?: string;
  pronouns?: string;
  headline?: string;
  bio?: string;
  location?: string;
  website?: string;
  skills?: string[];
  goals?: string;
  favoriteCourse?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  accounts: AccountRecord[];
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (displayName: string, email: string, password: string, username?: string) => Promise<void>;
  signOut: () => void;
  signOutAll: () => void;
  switchAccount: (accountId: string) => void;
  deleteAccount: (accountId?: string) => void;
  updateProfile: (update: ProfileUpdate) => void;
  changePassword: (currentPassword: string, nextPassword: string) => Promise<void>;
}

function readActiveUser(): AuthUser | null {
  try {
    const activeId = localStorage.getItem(activeAccountKey);
    const account = readAccounts().find((entry) => entry.id === activeId);
    return account ? toAuthUser(account) : null;
  } catch {
    return null;
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}

function base64ToBytes(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function derivePasswordVerifier(password: string, salt: Uint8Array<ArrayBuffer>): Promise<string> {
  if (!globalThis.crypto?.subtle) throw new Error("Secure browser cryptography is unavailable. Open this site on localhost or HTTPS.");
  const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const derivedBits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: passwordIterations, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return bytesToBase64(new Uint8Array(derivedBits));
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readActiveUser);
  const [accounts, setAccounts] = useState<AccountRecord[]>(readAccounts);

  const refreshAccounts = () => {
    const current = readAccounts();
    setAccounts(current);
    return current;
  };

  const signUp = async (displayName: string, email: string, password: string, customUsername?: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const currentAccounts = readAccounts();
    if (currentAccounts.some((account) => account.email === normalizedEmail)) {
      throw new Error("An account already exists for this email on this device.");
    }

    const rawUsername = (customUsername || displayName)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "");
    let cleanUsername = rawUsername || `user_${Math.floor(Math.random() * 9000 + 1000)}`;
    if (cleanUsername.length < 3) cleanUsername = `user_${cleanUsername}`;
    if (currentAccounts.some((account) => account.username?.toLowerCase() === cleanUsername)) {
      cleanUsername = `${cleanUsername}_${Math.floor(Math.random() * 900 + 100)}`;
    }

    const salt = crypto.getRandomValues(new Uint8Array(16));
    const account: AccountRecord = {
      id: crypto.randomUUID(),
      displayName: displayName.trim(),
      username: cleanUsername,
      email: normalizedEmail,
      createdAt: new Date().toISOString(),
      salt: bytesToBase64(salt),
      verifier: await derivePasswordVerifier(password, salt),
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
    if (!writeAccounts([...currentAccounts, account])) throw new Error("This browser could not save the account. Check available storage and try again.");
    localStorage.setItem(activeAccountKey, account.id);
    setUser(toAuthUser(account));
    setAccounts(readAccounts());
  };

  const signIn = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const currentAccounts = readAccounts();
    const account = currentAccounts.find((entry) => entry.email === normalizedEmail || entry.username?.toLowerCase() === normalizedEmail);
    if (!account) throw new Error("No local account matches that email or username. Create an account on this device first.");
    const candidate = await derivePasswordVerifier(password, base64ToBytes(account.salt));
    if (candidate !== account.verifier) throw new Error("The email, username, or password is incorrect.");
    localStorage.setItem(activeAccountKey, account.id);
    setUser(toAuthUser(account));
    setAccounts(currentAccounts);
  };

  const signOut = () => {
    localStorage.removeItem(activeAccountKey);
    setUser(null);
    refreshAccounts();
  };

  const signOutAll = () => {
    localStorage.removeItem(activeAccountKey);
    setUser(null);
    refreshAccounts();
  };

  const switchAccount = (accountId: string) => {
    const currentAccounts = readAccounts();
    const target = currentAccounts.find((entry) => entry.id === accountId);
    if (target) {
      localStorage.setItem(activeAccountKey, target.id);
      setUser(toAuthUser(target));
      setAccounts(currentAccounts);
    }
  };

  const deleteAccount = (accountId?: string) => {
    const idToDelete = accountId || user?.id;
    if (!idToDelete) return;
    const currentAccounts = readAccounts();
    const remaining = currentAccounts.filter((entry) => entry.id !== idToDelete);
    writeAccounts(remaining);
    setAccounts(remaining);
    if (user?.id === idToDelete) {
      if (remaining.length > 0) {
        localStorage.setItem(activeAccountKey, remaining[0].id);
        setUser(toAuthUser(remaining[0]));
      } else {
        localStorage.removeItem(activeAccountKey);
        setUser(null);
      }
    }
  };

  const updateProfile = (update: ProfileUpdate) => {
    if (!user) return;
    const currentAccounts = readAccounts();
    const account = currentAccounts.find((entry) => entry.id === user.id);
    if (!account) return;

    const nextEmail = update.email === undefined ? account.email : update.email.trim().toLowerCase();
    if (nextEmail !== account.email && currentAccounts.some((entry) => entry.id !== account.id && entry.email === nextEmail)) {
      throw new Error("Another local account already uses that email.");
    }
    if (update.email !== undefined && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(nextEmail)) {
      throw new Error("Enter a valid email address.");
    }
    if (update.displayName !== undefined && !update.displayName.trim()) {
      throw new Error("Display name cannot be empty.");
    }

    let nextUsername = account.username;
    if (update.username !== undefined) {
      const clean = update.username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
      if (!clean) {
        throw new Error("Username can only contain letters, numbers, and underscores.");
      }
      if (clean.length < 3) {
        throw new Error("Username must be at least 3 characters long.");
      }
      if (clean.length > 30) {
        throw new Error("Username cannot exceed 30 characters.");
      }
      if (currentAccounts.some((entry) => entry.id !== account.id && entry.username?.toLowerCase() === clean)) {
        throw new Error("That username is already taken by another account on this device.");
      }
      nextUsername = clean;
    }

    const profilePatch = Object.fromEntries(
      Object.entries(update).filter(([key]) => key !== "displayName" && key !== "username" && key !== "email")
    ) as Partial<UserProfile>;

    const updated: AccountRecord = {
      ...account,
      displayName: update.displayName === undefined ? account.displayName : update.displayName.trim(),
      username: nextUsername,
      email: nextEmail,
      ...profilePatch,
    };

    if (!writeAccounts(currentAccounts.map((entry) => (entry.id === updated.id ? updated : entry)))) {
      throw new Error("This browser is out of storage space. Try a smaller profile picture.");
    }
    setUser(toAuthUser(updated));
    setAccounts(readAccounts());
  };

  const changePassword = async (currentPassword: string, nextPassword: string) => {
    if (!user) throw new Error("Sign in to change your password.");
    if (nextPassword.length < 8) throw new Error("Use a new password with at least 8 characters.");
    const currentAccounts = readAccounts();
    const account = currentAccounts.find((entry) => entry.id === user.id);
    if (!account) throw new Error("This account is no longer stored on this device.");
    const currentVerifier = await derivePasswordVerifier(currentPassword, base64ToBytes(account.salt));
    if (currentVerifier !== account.verifier) throw new Error("The current password is incorrect.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const updated: AccountRecord = {
      ...account,
      salt: bytesToBase64(salt),
      verifier: await derivePasswordVerifier(nextPassword, salt),
    };
    if (!writeAccounts(currentAccounts.map((entry) => (entry.id === updated.id ? updated : entry)))) {
      throw new Error("This browser could not save the new password.");
    }
    setUser(toAuthUser(updated));
    setAccounts(readAccounts());
  };

  return (
    <AuthContext.Provider value={{ user, accounts, signIn, signUp, signOut, signOutAll, switchAccount, deleteAccount, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used within AuthProvider");
  return auth;
}
