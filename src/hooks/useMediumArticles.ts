import { useEffect, useState } from "react";

import { FALLBACK_ARTICLES, MEDIUM_RSS_URL } from "@/data/portfolio";

import type { ArticleItem } from "@/types/portfolio";

interface Rss2JsonItem {
  guid?: string;
  title?: string;
  pubDate?: string;
  link?: string;
  description?: string;
  content?: string;
  categories?: string[];
}

interface Rss2JsonResponse {
  status?: string;
  items?: Rss2JsonItem[];
}

function stripHtml(html: string): string {
  // Insert spaces around block boundaries so adjacent tags (e.g. <h3>+<p>) don't concatenate.
  const spaced = html.replace(
    /<\/?(?:p|div|h[1-6]|li|ul|ol|blockquote|pre|br|figure|figcaption|section|article)\b[^>]*>/gi,
    " ",
  );
  const doc = new DOMParser().parseFromString(spaced, "text/html");

  return (doc.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

function formatDate(raw?: string): string {
  if (!raw) {
    return "Medium";
  }

  const parsed = new Date(raw.replace(" ", "T"));
  if (Number.isNaN(parsed.getTime())) {
    return "Medium";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

function estimateReadingTime(html: string): string {
  // Exclude large <pre> code blocks so code-heavy tutorials don't over-report reading time.
  const withoutPre = html.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, " ");
  const text = stripHtml(withoutPre);
  if (!text) {
    return "3 min read";
  }

  const thaiChars = (text.match(/[\u0E00-\u0E7F]/g) ?? []).length;
  const nonThaiText = text.replace(/[\u0E00-\u0E7F]+/g, " ");
  const latinWords = nonThaiText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.round(latinWords / 200 + thaiChars / 1100);

  return `${Math.max(2, minutes)} min read`;
}

function toSafeMediumUrl(url?: string): string | null {
  if (!url) {
    return null;
  }

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function mapRssItems(items: Rss2JsonItem[]): ArticleItem[] {
  return items
    .slice(0, 3)
    .map((item, idx) => {
      const safeUrl = toSafeMediumUrl(item.link);
      const rawTitle = item.title?.trim();
      if (!safeUrl || !rawTitle) {
        return null;
      }

      const rawBody = item.content ?? item.description ?? "";
      const excerptSource = stripHtml(item.description ?? rawBody);
      const excerpt =
        excerptSource.length > 155
          ? `${excerptSource.slice(0, 152).trimEnd()}...`
          : excerptSource;

      const tags = (item.categories ?? [])
        .map((tag) => tag.replace(/-/g, " ").trim())
        .filter(Boolean)
        .slice(0, 3);

      return {
        id: item.guid ?? `medium-${idx}`,
        title: rawTitle,
        excerpt: excerpt || "Read the full technical article on Medium.",
        publishedAt: formatDate(item.pubDate),
        readingTime: estimateReadingTime(rawBody),
        tags: tags.length > 0 ? tags : ["Frontend", "Medium"],
        url: safeUrl,
      };
    })
    .filter((item): item is ArticleItem => item !== null);
}

export function useMediumArticles(): {
  articles: ArticleItem[];
  source: "fallback" | "live";
} {
  const [articles, setArticles] = useState<ArticleItem[]>(FALLBACK_ARTICLES);
  const [source, setSource] = useState<"fallback" | "live">("fallback");

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);

    const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
      MEDIUM_RSS_URL,
    )}`;

    fetch(endpoint, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Rss2JsonResponse) => {
        if (data.status !== "ok" || !Array.isArray(data.items)) {
          return;
        }

        const mapped = mapRssItems(data.items);
        if (mapped.length > 0) {
          setArticles(mapped);
          setSource("live");
        }
      })
      .catch(() => {
        // Keep static fallback articles cleanly if feed is unreachable or blocked.
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      window.clearTimeout(timeoutId);

      controller.abort();
    };
  }, []);

  return { articles, source };
}
