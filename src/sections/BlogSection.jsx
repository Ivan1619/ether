import { blogContent } from "../content/mainPageContent";

export default function BlogSection() {
  return (
    <section className="blog reveal-section">
      <div className="blog-player" aria-hidden="true">
        <div className="player-screen" />
        <div className="player-controls">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="blog-title">{blogContent.title}</div>
    </section>
  );
}
