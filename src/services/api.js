const BASE = "https://dtnl-frontend-case.vercel.app/api";

export async function getWeather() {
  const res = await fetch(`${BASE}/get-weather`);
  if (!res.ok) throw new Error("Failed to fetch weather");
  return res.json();
}

export async function getActivities() {
  const res = await fetch(`${BASE}/get-things-to-do`);
  if (!res.ok) throw new Error("Failed to fetch activities");
  return res.json();
}
