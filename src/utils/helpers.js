export const FALLBACK_COURSE =
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80";

export const FALLBACK_CATEGORY =
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80";

export const FALLBACK_AVATAR =
  "https://ui-avatars.com/api/?background=059669&color=F9FAFB&bold=true&name=";

const TOPIC_FALLBACKS = [
  {
    keywords: ["react", "frontend", "web", "html", "css", "javascript", "typescript", "node"],
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    keywords: ["data", "database", "sql", "mongo", "analytics", "python", "ai", "ml"],
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    keywords: ["design", "ui", "ux", "figma", "graphic"],
    url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    keywords: ["business", "marketing", "finance", "management", "career"],
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
];

export function getTopicFallback(title = "", defaultFallback = FALLBACK_COURSE) {
  const lower = String(title).toLowerCase();
  const match = TOPIC_FALLBACKS.find((item) =>
    item.keywords.some((kw) => lower.includes(kw))
  );
  return match ? match.url : defaultFallback;
}

export function imgSrc(url, fallback = FALLBACK_COURSE) {
  if (!url || url === "null" || url === "undefined") return fallback;
  return url;
}

export function fullName(user) {
  if (!user) return "Unknown";
  return `${user.firstName || ""} ${user.secondName || ""}`.trim() || "User";
}

export function userInitials(user) {
  if (!user) return "U";
  const first = user.firstName?.[0] || "";
  const second = user.secondName?.[0] || "";
  return (first + second).toUpperCase() || "U";
}

export function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function progressPercent(completed = 0, total = 0) {
  if (!total) return 0;
  return Math.min(100, Math.round((completed / total) * 100));
}
