import type { Metadata } from "next";
import Writing from "./Writing";
import styles from "./page.module.css";
import Pagination from "../components/Pagination";

type Post = {
  title: string;
  slug: string;
  category: string;
  date: string;
  description: string;
};

export const metadata: Metadata = { title: "Writing" };

const PER_PAGE = 10;
const timeZone = "Asia/Jakarta";
const yearFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone });
const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "short", day: "numeric", timeZone,
});

async function getPosts(): Promise<Post[] | null> {
  try {
    const res = await fetch("https://blog.fariqdoing.tech/api/posts/", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`API responded with ${res.status}`);
    const posts = await res.json();
    return Array.isArray(posts) ? posts : null;
  } catch {
    return null;
  }
}

export default async function Blog({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const result = await getPosts();
  const allPosts = result ?? [];
  const params = await searchParams;
  const totalPages = Math.ceil(allPosts.length / PER_PAGE);
  const currentPage = Math.max(1, Math.min(totalPages, Math.floor(Number(params.page)) || 1));
  const offset = (currentPage - 1) * PER_PAGE;
  const posts = allPosts.slice(offset, offset + PER_PAGE);
  const dates = allPosts.map(post => Date.parse(post.date)).filter(Number.isFinite);
  const range = dates.length ? yearFormat.formatRange(Math.min(...dates), Math.max(...dates)) : "";

  return (
    <Writing range={range}>
      {result === null ? (
        <p className={styles.status} role="status">
          Couldn’t load posts. <a href="https://blog.fariqdoing.tech/">Open the blog</a>
        </p>
      ) : posts.length === 0 ? (
        <p className={styles.status}>No posts yet.</p>
      ) : (
        <ol className={styles.contents} start={offset + 1} aria-label="Blog posts">
          {posts.map((post, i) => {
            const date = new Date(post.date);
            return (
              <li key={post.slug}>
                <a className={styles.entry} href={`https://blog.fariqdoing.tech/posts/${post.slug}/`}
                  target="_blank" rel="noopener noreferrer">
                  <span aria-hidden="true" className={styles.number}>
                    {String(offset + i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.title}>{post.title}</span>
                  <span className={styles.meta}>
                    {post.category && <span className={styles.category}>{post.category}</span>}
                    {Number.isFinite(date.getTime()) && (
                      <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>
                    )}
                  </span>
                  {post.description && <span className={styles.description}>{post.description}</span>}
                </a>
              </li>
            );
          })}
        </ol>
      )}
      <Pagination basePath="/blog" currentPage={currentPage} totalPages={totalPages} />
    </Writing>
  );
}
