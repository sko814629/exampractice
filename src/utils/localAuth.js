/**
 * Local Student Account Manager (used when Supabase .env.local is not yet configured).
 * Uses salted SHA-256 hashing via Web Crypto API and isolates student accounts
 * strictly from admin privileges.
 */

const ACCOUNTS_KEY = "railprep_local_accounts_v1";
const SESSION_KEY = "railprep_local_session_v1";

function getStorage(storageOpt) {
  if (storageOpt) return storageOpt;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readJson(storage, key, fallback) {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) ?? fallback : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(storage, key, value) {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function makeId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "stu_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
}

function makeSalt() {
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export async function hashPassword(password, salt) {
  const input = `${salt}:${password}`;
  if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Fallback deterministic hash for non-HTTPS IP contexts where crypto.subtle is unavailable
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

export async function registerLocalAccount({ email, password, displayName }, storageOpt) {
  const storage = getStorage(storageOpt);
  if (!storage) {
    return { ok: false, error: "Browser storage is unavailable. Enable cookies/storage or use Guest Practice." };
  }

  const normalizedEmail = String(email || "").trim().toLowerCase();
  const cleanName = String(displayName || "").trim();

  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (!cleanName) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!password || String(password).length < 6) {
    return { ok: false, error: "Password must be at least 6 characters." };
  }

  const accounts = readJson(storage, ACCOUNTS_KEY, []);
  if (accounts.some((a) => a.email === normalizedEmail)) {
    return { ok: false, error: "An account with this email already exists. Please sign in." };
  }

  const salt = makeSalt();
  const passwordHash = await hashPassword(String(password), salt);
  const newUser = {
    id: makeId(),
    email: normalizedEmail,
    displayName: cleanName,
    targetExamSlug: "rrb-ntpc-cbt-1",
    preferredLanguage: "bi",
    salt,
    passwordHash,
    role: "student",
    isLocal: true,
    createdAt: new Date().toISOString()
  };

  accounts.push(newUser);
  writeJson(storage, ACCOUNTS_KEY, accounts);

  const sessionUser = {
    id: newUser.id,
    email: newUser.email,
    displayName: newUser.displayName,
    targetExamSlug: newUser.targetExamSlug,
    preferredLanguage: newUser.preferredLanguage,
    role: "student",
    isLocal: true
  };
  writeJson(storage, SESSION_KEY, sessionUser);

  return { ok: true, user: sessionUser };
}

export async function loginLocalAccount({ email, password }, storageOpt) {
  const storage = getStorage(storageOpt);
  if (!storage) {
    return { ok: false, error: "Browser storage is unavailable." };
  }

  const normalizedEmail = String(email || "").trim().toLowerCase();
  const accounts = readJson(storage, ACCOUNTS_KEY, []);
  const account = accounts.find((a) => a.email === normalizedEmail);

  if (!account) {
    return { ok: false, error: "No account found with that email. Please create an account first." };
  }

  const candidateHash = await hashPassword(String(password || ""), account.salt);
  if (candidateHash !== account.passwordHash) {
    return { ok: false, error: "Incorrect password. Please try again." };
  }

  const sessionUser = {
    id: account.id,
    email: account.email,
    displayName: account.displayName,
    targetExamSlug: account.targetExamSlug || "rrb-ntpc-cbt-1",
    preferredLanguage: account.preferredLanguage || "bi",
    role: "student",
    isLocal: true
  };
  writeJson(storage, SESSION_KEY, sessionUser);

  return { ok: true, user: sessionUser };
}

export function getLocalSession(storageOpt) {
  const storage = getStorage(storageOpt);
  return readJson(storage, SESSION_KEY, null);
}

export function logoutLocalAccount(storageOpt) {
  const storage = getStorage(storageOpt);
  if (!storage) return;
  try {
    storage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

export function updateLocalAccountProfile(userId, patch, storageOpt) {
  const storage = getStorage(storageOpt);
  if (!storage || !userId) return;

  const accounts = readJson(storage, ACCOUNTS_KEY, []);
  const updatedAccounts = accounts.map((a) => (a.id === userId ? { ...a, ...patch } : a));
  writeJson(storage, ACCOUNTS_KEY, updatedAccounts);

  const session = readJson(storage, SESSION_KEY, null);
  if (session && session.id === userId) {
    writeJson(storage, SESSION_KEY, { ...session, ...patch });
  }
}
