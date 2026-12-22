const USERS_KEY = "demo_users";
const SESSION_KEY = "demo_session";

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function toPublicUser({ id, name, email }) {
  return { id, name, email };
}

export function getCurrentUser() {
  return readJSON(SESSION_KEY, null);
}

export async function register({ name, email, password }) {
  const users = readJSON(USERS_KEY, []);
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("EMAIL_EXISTS");
  }

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: await hashPassword(password),
  };

  writeJSON(USERS_KEY, [...users, user]);
  const publicUser = toPublicUser(user);
  writeJSON(SESSION_KEY, publicUser);
  return publicUser;
}

export async function login({ email, password }) {
  const users = readJSON(USERS_KEY, []);
  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await hashPassword(password);

  const user = users.find(
    (item) =>
      item.email === normalizedEmail && item.passwordHash === passwordHash,
  );

  if (!user) throw new Error("INVALID_CREDENTIALS");

  const publicUser = toPublicUser(user);
  writeJSON(SESSION_KEY, publicUser);
  return publicUser;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
