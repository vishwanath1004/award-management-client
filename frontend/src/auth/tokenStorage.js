const AUTH_STORAGE_KEY = "sg-awards-admin-token";

export function getToken() {
  if (typeof window === "undefined") {
    return "";
  }

  return localStorage.getItem(AUTH_STORAGE_KEY) || "";
}

export function setToken(token) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(AUTH_STORAGE_KEY, token);
}

export function clearToken() {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(AUTH_STORAGE_KEY);
}
