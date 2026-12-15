export const API_BASE_URL = "https://admin.karmafinancial.in/";

/**
 * Resolve a backend blog thumbnail path into a full image URL.
 */
export function getThumbnailUrl(thumbnail) {
  if (!thumbnail || typeof thumbnail !== "string") return null;
  const trimmed = thumbnail.trim();
  if (!trimmed) return null;

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const cleanPath = trimmed.replace(/^\/+/, "");
  if (cleanPath.startsWith("storage/")) {
    return `${API_BASE_URL}/${cleanPath}`;
  }

  return `${API_BASE_URL}/storage/${cleanPath}`;
}

/**
 * Normalize a blog category whether it arrives as a string or an object.
 */
export function getCategoryLabel(category) {
  if (!category) return "";
  if (typeof category === "string") return category.trim();
  if (typeof category === "object") {
    return (category.name || category.title || category.label || "").trim();
  }
  return String(category).trim();
}

/**
 * Format an API date string into a readable date label.
 */
export function formatBlogDate(dateValue, fallback = "") {
  if (!dateValue) return fallback;
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return fallback;

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Strip HTML tags from content for plain-text excerpts and read-time estimates.
 */
export function stripHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Estimate reading time in minutes based on post content or excerpt.
 */
export function estimateReadTime(post) {
  if (!post) return null;
  const text = stripHtml(post.content || post.excerpt || "");
  if (!text) return null;
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

/**
 * Extract an array of blog posts from common API response shapes.
 */
export function extractPostsList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.posts)) return payload.posts;
  return [];
}

/**
 * Extract a single blog post object from common API response shapes.
 */
export function extractSinglePost(payload) {
  const candidate = payload?.post ?? payload?.data ?? payload;
  if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
    return null;
  }
  if (!candidate.title && !candidate.id && !candidate.slug) {
    return null;
  }
  return candidate;
}
