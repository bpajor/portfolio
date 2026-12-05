"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { apiUrl } from "../../api-url";
import { PageIntro } from "../../_components/site-frame";
import { posts as staticPosts } from "../../site-data";
import { CommentsSection } from "./comments-section";
import { type PublicPost, formatPublishedDate, hasRenderableRichHtml, markdownSections, readingTime, staticPostToPublicPost } from "../blog-model";

const fallbackPosts = staticPosts.map(staticPostToPublicPost);

export function BlogPostClient({ slug, initialPost }: { slug: string; initialPost?: PublicPost | null }) {
  const fallbackPost = fallbackPosts.find((post) => post.slug === slug) ?? null;
  const [post, setPost] = useState(initialPost ?? fallbackPost);
  const [missing, setMissing] = useState(!initialPost && !fallbackPost);
  const [richHeadings, setRichHeadings] = useState<Array<{ id: string; label: string }>>([]);
  const readRichHeadings = useCallback((element: HTMLDivElement | null) => {
    if (!element) return;
    setRichHeadings(Array.from(element.querySelectorAll("h2")).map((heading, index) => {
      const id = heading.id || `article-section-${index + 1}`;
      heading.id = id;
      return { id, label: heading.textContent ?? "" };
    }));
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(apiUrl(`/posts/${slug}`), { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) return null;
        return response.ok ? (await response.json()) as PublicPost : initialPost ?? fallbackPost;
      })
      .then((next) => {
        if (!controller.signal.aborted) { setPost(next); setMissing(!next); }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setPost(initialPost ?? fallbackPost);
          setMissing(!initialPost && !fallbackPost);
        }
      });
    return () => controller.abort();
  }, [fallbackPost, initialPost, slug]);

  const crumb = <Link href="/blog" className="crumb">← All writing</Link>;
  if (missing) return <PageIntro eyebrow="WRITING" title="Post not found" crumb={crumb} />;
  if (!post) return <p className="site-note" role="status">Loading post…</p>;

  const richHtml = hasRenderableRichHtml(post.contentHtmlSanitized) ? post.contentHtmlSanitized : null;
  const sections = markdownSections(post.contentMarkdown).map((section, index) => ({ ...section, id: `article-section-${index + 1}` }));
  const toc = richHtml ? richHeadings : sections.map(({ id, heading }) => ({ id, label: heading }));
  const reading = post.id === post.slug ? staticPosts.find((item) => item.slug === slug)?.readingTime : undefined;

  return (
    <>
      <PageIntro eyebrow={`${formatPublishedDate(post.publishedAt).toUpperCase()} / ${(reading ?? readingTime(richHtml ?? post.contentMarkdown ?? post.excerpt)).toUpperCase()}`}
        title={post.title} body={post.excerpt} crumb={crumb} />
      <div className="article-grid">
        {toc.length > 0 && <aside aria-label="On this page">
          <div className="mono">ON THIS PAGE</div>
          {toc.filter(({ label }) => label.trim()).map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </aside>}
        <article>
          {post.ogImageId && (
            // eslint-disable-next-line @next/next/no-img-element -- Uploaded media has unknown dimensions; preserve its original aspect ratio.
            <img className="article-hero" src={apiUrl(`/media/${post.ogImageId}`)} alt={post.title} />
          )}
          {richHtml ? <div key={richHtml} ref={readRichHeadings} className="rich-copy" dangerouslySetInnerHTML={{ __html: richHtml }} /> :
            sections.map(({ id, heading, body }) => <section key={id} id={id}><h2>{heading}</h2>{body && <p className="whitespace-pre-line">{body}</p>}</section>)}
          {(slug === "mcp-as-a-portfolio-interface" || slug === "designing-low-cost-production-portfolio") &&
            <p className="related-note"><Link className="textlink" href="/projects/portfolio-platform">See the related project →</Link></p>}
          {post.tags.length > 0 && <div className="post-tags mono" aria-label="Article tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
          <CommentsSection slug={post.slug} />
        </article>
      </div>
    </>
  );
}
