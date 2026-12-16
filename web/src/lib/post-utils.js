export function extractBody(markdown) {
  let body = markdown || "";
  if (body.startsWith("---")) {
    const end = body.indexOf("\n---", 3);
    if (end !== -1) {
      body = body.slice(end + 4);
    }
  }
  return body.trim();
}

export function toPlainText(text) {
  return String(text || "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]*`/g, "")
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+.*$/gm, "")
    .replace(/[>*_~-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function summarize(text, maxLength = 220) {
  const proseBlocks = String(text || "")
    .replace(/```[\s\S]*?```/g, "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter((block) => block && !block.startsWith("#"))
    .slice(0, 2)
    .join(" ");
  return toPlainText(proseBlocks).slice(0, maxLength).trim();
}

export function estimateMinutes(text) {
  const words = String(text || "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function normalizeTags(tags) {
  if (!Array.isArray(tags)) {
    return [];
  }
  return tags
    .map((tag) => String(tag ?? "").trim())
    .filter(Boolean);
}
