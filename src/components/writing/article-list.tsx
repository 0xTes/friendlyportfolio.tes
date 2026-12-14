import { EmptyState } from "@/components/ui/empty-state";
import type { Article } from "@/types/article";

export function ArticleList({ articles }: { articles: readonly Article[] }) {
  if (articles.length === 0) {
    return <EmptyState label="Writing archive" title="The first notes will land here." description="This space is reserved for writing from Substack. The archive is not connected yet." />;
  }
  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li key={article.id}>
          <p className="annotation">
            <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(article.publishedAt))}</time>
            {article.author && <> / {article.author}</>}
          </p>
          <h2><a href={article.url}>{article.title} <span aria-hidden="true">↗</span></a></h2>
          <p>{article.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}