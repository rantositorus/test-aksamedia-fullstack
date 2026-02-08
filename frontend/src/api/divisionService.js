import { apiFetch } from "./config";

export async function getDivisions(name = "", signal) {
  const params = new URLSearchParams();
  if (name) params.append("name", name);

  const response = await apiFetch(`/divisions?${params}`, {}, signal);
  return response.data.divisions;
}
