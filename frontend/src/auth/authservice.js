import { apiFetch } from "../api/config";

const AUTH_TOKEN_KEY = "auth_token";
const AUTH_USER_KEY = "auth_user";

export async function login(username, password) {
  const response = await apiFetch("/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

  if (response.status === "success") {
    localStorage.setItem(AUTH_TOKEN_KEY, response.data.token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(response.data.admin));
    return true;
  }
  return false;
}

export async function logout() {
  try {
    await apiFetch("/logout", { method: "POST" });
  } finally {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  }
}

export function getAuthUser() {
  const user = localStorage.getItem(AUTH_USER_KEY);
  return user ? JSON.parse(user) : null;
}

export function isAuth() {
  return Boolean(localStorage.getItem(AUTH_TOKEN_KEY));
}

export function updateFullName(name) {
  const user = getAuthUser();
  if (user) {
    user.name = name;
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  }
}
