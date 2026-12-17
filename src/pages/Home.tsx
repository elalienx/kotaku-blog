import stories from "../data/stories";

export default function Home() {
  const [featured, ...moreStories] = stories;
  return (
    <>
      {/* News ticket */}
      <div className="ticker">
        <span>The games, the culture, the good stuff</span>
        <span>✳</span>
        <span>New stories every day</span>
        <span>✳</span>
        <span>The games, the culture, the good stuff</span>
      </div>

      {/* Intro */}
      <header className="intro-row">
        <div>
          <p className="eyebrow">A blog about games &amp; the people who love them</p>
          <h1>
            Your daily dose
            <br />
            of <em>play.</em>
          </h1>
        </div>
        <p className="intro-note">
          News, opinions, and odd little corners of pop culture. Pull up a chair, stay a while.
        </p>
      </header>

      {/* Featured */}
      <section className="featured" id="latest">
        <a
          className="feature-image image-link"
          href={`/article/${featured.slug}`}
          aria-label={`Read ${featured.title}`}
        >
          <img src={featured.image} alt={featured.imageAlt} />
          <span className="image-sticker">
            ★ Must
            <br />
            play ★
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
          The big story <b>01</b>
        </span>
      </section>

      {/* More */}
      <section className="more-section" id="games">
        <div className="section-heading">
          <h2>More good stuff</h2>
          <a className="demo-disabled" href="#">
            View all stories <span>↗</span>
          </a>
        </div>
        <div className="story-grid">
          {moreStories.map((story, index) => (
            <article className="story-card" key={story.slug}>
              <a className="card-image image-link" href={`/article/${story.slug}`}>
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
                Read the story <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <aside className="newsletter" id="about">
        <div className="newsletter-star">✳</div>
        <div>
          <p className="eyebrow">The good stuff, occasionally</p>
          <h2>Get in the game.</h2>
          <p>Our favorite reads, sent your way. No boss fights, no spam.</p>
        </div>
        <a className="demo-disabled" href="#">
          Sign me up <span>↗</span>
        </a>
      </aside>
    </>
  );
}
