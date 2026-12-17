import ReactMarkdown from "react-markdown";

const postBodies = import.meta.glob("./posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

type Story = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
};

const stories: Story[] = [
  {
    slug: "the-next-big-thing",
    category: "Games",
    title: "The next big thing is probably hiding in your backlog",
    excerpt:
      "A tiny, strange, deeply personal game is making the case for playing what you already own.",
    date: "May 14, 2016",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1500&q=85",
    imageAlt: "A colorful arcade cabinet glowing in a dark room",
  },
  {
    slug: "weekend-side-quests",
    category: "Culture",
    title: "Weekend side quests: three weird things worth your time",
    excerpt: "A zine, a speedrun, and one very good sandwich.",
    date: "May 13, 2016",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Retro game controller on a desk",
  },
  {
    slug: "after-the-credits",
    category: "Movies",
    title: "After the credits, stay for the conversation",
    excerpt: "The best part of movie night might be the group chat afterward.",
    date: "May 12, 2016",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Rows of red cinema seats in a theater",
  },
];

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Kotaku home">
        KOTAKU<span>!</span>
      </a>
      <nav aria-label="Main navigation">
        <a className="demo-disabled" href="#" title="Disabled just for demo">
          Latest
        </a>
        <a className="demo-disabled" href="#" title="Disabled just for demo">
          Games
        </a>
        <a className="demo-disabled" href="#" title="Disabled just for demo">
          Culture
        </a>
        <a className="demo-disabled" href="#" title="Disabled just for demo">
          About
        </a>
      </nav>
      <a
        className="tip-link demo-disabled"
        href="#"
        title="Disabled just for demo"
      >
        Send a tip <span>↗</span>
      </a>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2016 KOTAKU!</span>
      <span>THE INTERNET IS A BIG PLACE. PLAY SOMETHING.</span>
      <a href="/">Back to the top ↑</a>
    </footer>
  );
}

function HomePage() {
  const [featured, ...moreStories] = stories;
  return (
    <>
      <div className="ticker">
        <span>THE GAMES, THE CULTURE, THE GOOD STUFF</span>
        <span>✳</span>
        <span>NEW STORIES EVERY DAY</span>
        <span>✳</span>
        <span>THE GAMES, THE CULTURE, THE GOOD STUFF</span>
      </div>
      <main className="page-shell">
        <section className="intro-row">
          <div>
            <p className="eyebrow">
              A BLOG ABOUT GAMES &amp; THE PEOPLE WHO LOVE THEM
            </p>
            <h1>
              Your daily dose
              <br />
              of <em>play.</em>
            </h1>
          </div>
          <p className="intro-note">
            News, opinions, and odd little corners of pop culture. Pull up a
            chair, stay a while.
          </p>
        </section>
        <section className="featured" id="latest">
          <a
            className="feature-image image-link"
            href={`/article/${featured.slug}`}
            aria-label={`Read ${featured.title}`}
          >
            <img src={featured.image} alt={featured.imageAlt} />
            <span className="image-sticker">
              ★ MUST
              <br />
              PLAY ★
            </span>
          </a>
          <div className="feature-copy">
            <div className="story-meta">
              <span className="category">{featured.category}</span>
              <span>{featured.date}</span>
            </div>
            <h2>
              <a href={`/article/${featured.slug}`}>{featured.title}</a>
            </h2>
            <p>{featured.excerpt}</p>
            <div className="byline">
              <span className="avatar">K</span>
              <span>
                By <strong>Alexandra Hall</strong>
                <small>{featured.readTime}</small>
              </span>
              <a
                className="read-arrow"
                href={`/article/${featured.slug}`}
                aria-label="Read featured story"
              >
                ↗
              </a>
            </div>
          </div>
          <span className="feature-label">
            THE BIG STORY <b>01</b>
          </span>
        </section>
        <section className="more-section" id="games">
          <div className="section-heading">
            <h2>More good stuff</h2>
            <a
              className="demo-disabled"
              href="#"
              title="Disabled just for demo"
            >
              VIEW ALL STORIES <span>↗</span>
            </a>
          </div>
          <div className="story-grid">
            {moreStories.map((story, index) => (
              <article className="story-card" key={story.slug}>
                <a
                  className="card-image image-link"
                  href={`/article/${story.slug}`}
                >
                  <img src={story.image} alt={story.imageAlt} />
                  <span className="card-number">0{index + 2}</span>
                </a>
                <div className="story-meta">
                  <span className="category">{story.category}</span>
                  <span>{story.date}</span>
                </div>
                <h3>
                  <a href={`/article/${story.slug}`}>{story.title}</a>
                </h3>
                <p>{story.excerpt}</p>
                <a className="card-read" href={`/article/${story.slug}`}>
                  READ THE STORY <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>
        <aside className="newsletter" id="about">
          <div className="newsletter-star">✳</div>
          <div>
            <p className="eyebrow">THE GOOD STUFF, OCCASIONALLY</p>
            <h2>Get in the game.</h2>
            <p>Our favorite reads, sent your way. No boss fights, no spam.</p>
          </div>
          <a className="demo-disabled" href="#" title="Disabled just for demo">
            SIGN ME UP <span>↗</span>
          </a>
        </aside>
      </main>
      <Footer />
    </>
  );
}

function ArticlePage({ story }: { story: Story }) {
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
            {postBodies[`./posts/${story.slug}.md`] ?? ""}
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

function App() {
  const path = window.location.pathname;
  const slug = path.startsWith("/article/") ? path.split("/")[2] : undefined;
  const story = stories.find((item) => item.slug === slug);
  return (
    <div className="site">
      <Header />
      {story ? <ArticlePage story={story} /> : <HomePage />}
    </div>
  );
}

export default App;
