// Node modules
import ReactMarkdown from "react-markdown";

// Project files
import type { Story } from "../data/stories";

const postBodies = import.meta.glob("../posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export default function Article({ story }: { story: Story }) {
  return (
    <main className="article-shell">
      {/* Back link top */}
      <a className="back-link" href="/">
        ← Back to the front page
      </a>

      {/* Header */}
      <header>
        <div className="article-kicker">
          <span className="category">{story.category}</span>
          <span>Feature · {story.date}</span>
        </div>
        <h1>{story.title}</h1>
        <p className="article-deck">{story.excerpt}</p>
        <div className="article-byline">
          <span className="avatar">K</span>
          <span>
            By <strong>Alexandra Hall</strong>
            <small>{story.readTime} · Updated May 14, 2016</small>
          </span>
          <span className="share-label">Share this story ↗</span>
        </div>
        <figure className="article-hero">
          <img src={story.image} alt={story.imageAlt} />
          <figcaption>
            Somewhere between the loading screen and the credits, something clicked.{" "}
            <span>
              {story.slug === "nintendo-duo" ? (
                <a href={story.image}>Image via Wired</a>
              ) : story.slug === "remembering-the-snes-pro" ? (
                <a href="https://commons.wikimedia.org/wiki/File:Nintendo-Super-NES-Console-FL.jpg">
                  Photo by Evan-Amos / Wikimedia Commons (public domain)
                </a>
              ) : (
                "Photo: Kotaku staff"
              )}
            </span>
          </figcaption>
        </figure>
      </header>

      {/* Article */}
      <article className="article-body">
        <ReactMarkdown>{postBodies[`../posts/${story.slug}.md`] ?? ""}</ReactMarkdown>
        <div className="article-end">✳</div>
      </article>

      {/* Back link bottom */}
      <a className="next-story" href="/">
        More stories from Kotaku <span>↗</span>
      </a>
    </main>
  );
}
