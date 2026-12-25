// src/lib/cookieUsage.js
export const DAILY_LIMIT = 5;
const COOKIE_NAME = "chat_usage";

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

export function getUsageCookie() {
  if (typeof document === "undefined") return { date: todayKey(), count: 0 };
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${COOKIE_NAME}=`));
  if (!match) return { date: todayKey(), count: 0 };

  try {
    const value = decodeURIComponent(match.split("=")[1]);
    const parsed = JSON.parse(value);
    if (parsed && parsed.date === todayKey()) {
      return { date: parsed.date, count: Number(parsed.count) || 0 };
    }
  } catch {}
  return { date: todayKey(), count: 0 };
}

export function setUsageCookie(count) {
  if (typeof document === "undefined") return;
  const payload = encodeURIComponent(
    JSON.stringify({ date: todayKey(), count }),
  );
  const maxAge = 60 * 60 * 24; // 24 ساعة
  document.cookie = `${COOKIE_NAME}=${payload}; path=/; max-age=${maxAge}; SameSite=Lax`;
}
