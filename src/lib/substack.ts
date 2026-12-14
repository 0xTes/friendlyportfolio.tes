import type { Article } from "@/types/article";

/**
 * Phase 1 stub for server-side callers; no live retrieval is implemented.
 * Phase 2 will read SUBSTACK_FEED_URL here, retrieve and parse RSS, and
 * normalize provider data into Article objects. Keep those details out of UI.
 */
export async function getSubstackArticles(): Promise<Article[]> {
  return [];
}