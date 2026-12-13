const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const defaultApiUrl = import.meta.env.DEV
  ? "http://127.0.0.1:8000"
  : window.location.origin;

const resolvedApiUrl = new URL(configuredApiUrl || defaultApiUrl);
const localHostnames = ["localhost", "127.0.0.1"];
if (
  import.meta.env.DEV &&
  localHostnames.includes(window.location.hostname) &&
  localHostnames.includes(resolvedApiUrl.hostname)
) {
  resolvedApiUrl.hostname = window.location.hostname;
}

export const API_BASE_URL = resolvedApiUrl.toString().replace(/\/+$/, "");

export function apiUrl(path: string): string {
  return `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
}

export function mediaUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return apiUrl(path);
}

export function publicAssetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
