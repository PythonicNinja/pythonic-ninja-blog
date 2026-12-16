import {
  estimateMinutes,
  extractBody,
  normalizeTags,
  summarize,
  toPlainText,
} from "./post-utils.js";

type MarkdownModule = {
  url: string;
  frontmatter: {
    title?: string;
    subtitle?: string;
    summary?: string;
    description?: string;
    date?: string | Date;
    tags?: unknown[];
    image?: string;
    category?: string;
  };
  rawContent: () => string;
};

export type BlogPost = {
  url: string;
  title: string;
  subtitle: string;
  summary: string;
  date: string;
  tags: string[];
  image: string;
  category: string;
  minutes: number;
  searchText: string;
};

const modules = import.meta.glob("../pages/blog/*.md", { eager: true }) as Record<string, MarkdownModule>;

function formatDate(date: string | Date | undefined): string {
  return String(date || "").split("T")[0];
}

export const posts: BlogPost[] = Object.values(modules)
  .map((module) => {
    const frontmatter = module.frontmatter || {};
    const raw = module.rawContent();
    const body = extractBody(raw);
    const tags = normalizeTags(frontmatter.tags);
    const title = String(frontmatter.title || "").trim();
    const subtitle = String(frontmatter.subtitle || "").trim();
    const summary = String(frontmatter.summary || frontmatter.description || summarize(body)).trim();
    const plainBody = toPlainText(body);

    return {
      url: module.url,
      title,
      subtitle,
      summary,
      date: formatDate(frontmatter.date),
      tags,
      image: String(frontmatter.image || "").trim(),
      category: String(frontmatter.category || "").trim(),
      minutes: estimateMinutes(body),
      searchText: [title, subtitle, tags.join(" "), plainBody]
        .join(" ")
        .toLowerCase()
        .slice(0, 12000),
    };
  })
  .filter((post) => post.title && post.date)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export const featuredPost = posts[0];

export function postsByTag(tag: string): BlogPost[] {
  const normalized = tag.toLowerCase();
  return posts.filter((post) => post.tags.map((item) => item.toLowerCase()).includes(normalized));
}

export function allTags(): string[] {
  return Array.from(new Set(posts.flatMap((post) => post.tags.map((tag) => tag.toLowerCase())))).sort();
}
