// Node modules
import ReactMarkdown from "react-markdown";

// Project files
import type { Story } from "../data/stories";
import Footer from "../components/Footer";

const postBodies = import.meta.glob("../posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export default function Article({ story }: { story: Story }) {
  return (
    <>
      <main className="article-shell">
        <a className="back-link" href="/">
          ← BACK TO THE FRONT PAGE
        </a>
        <div className="article-kicker">
          <span className="category">{story.category}</span>
          <span>FEATURE · {story.date}</span>
        </div>
        <h1>{story.title}</h1>
        <p className="article-deck">{story.excerpt}</p>
        <div className="article-byline">
          <span className="avatar">K</span>
          <span>
            By <strong>Alexandra Hall</strong>
            <small>{story.readTime} · Updated May 14, 2016</small>
          </span>
          <span className="share-label">SHARE THIS STORY ↗</span>
        </div>
        <figure className="article-hero">
          <img src={story.image} alt={story.imageAlt} />
          <figcaption>
            Somewhere between the loading screen and the credits, something
            clicked. <span>PHOTO: KOTAKU STAFF</span>
          </figcaption>
        </figure>
        <article className="article-body">
          <ReactMarkdown>
            {postBodies[`../posts/${story.slug}.md`] ?? ""}
          </ReactMarkdown>
          <div className="article-end">✳</div>
        </article>
        <a className="next-story" href="/">
          MORE STORIES FROM KOTAKU <span>↗</span>
        </a>
      </main>
      <Footer />
    </>
  );
}

