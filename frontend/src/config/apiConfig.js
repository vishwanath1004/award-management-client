function normalizeApiBaseUrl(value) {
  const raw = String(value ?? "").trim();

  if (!raw) {
    if (import.meta.env.DEV) {
      return "http://localhost:5008";
    }

    return "/sg-api";
  }

  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(raw) || raw.startsWith("//")) {
    return raw.replace(/\/+$/, "");
  }

  if (raw.startsWith("/")) {
    return raw.replace(/\/+$/, "");
  }

  return `http://${raw.replace(/\/+$/, "")}`;
}

export const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL);
