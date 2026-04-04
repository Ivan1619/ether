import { blogContent } from "../content/mainPageContent";

export default function BlogSection() {
  return (
    <section
      className="blog reveal-section bg-[linear-gradient(180deg,#f0e5dc_0%,#efe3db_100%)] [background-image:radial-gradient(circle_at_10%_16%,rgba(128,147,124,0.14)_0%,rgba(128,147,124,0)_32%),linear-gradient(180deg,#f0e5dc_0%,#efe3db_100%)]"
    >
      <div className="mx-auto grid w-full max-w-[74rem] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[clamp(1.5rem,4vw,3rem)] max-[900px]:grid-cols-1">
        <div className="max-w-[42rem]">
          <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(42,52,39,0.72)]">{blogContent.eyebrow}</p>
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-balance">{blogContent.title}</h2>
          <p className="mt-4 max-w-[40rem] text-base leading-7 text-[rgba(38,45,35,0.82)]">{blogContent.body}</p>
        </div>

        <div className="blog-feature stagger-in grid gap-4">
          <article className="stagger-item rounded-[1.4rem] border border-[rgba(255,250,245,0.7)] bg-[linear-gradient(180deg,rgba(255,251,247,0.94)_0%,rgba(242,233,225,0.92)_100%)] p-7 shadow-[0_24px_44px_rgba(34,41,30,0.12)] max-[700px]:p-5">
            <p className="mb-3 text-[0.72rem] uppercase tracking-[0.16em] text-[rgba(46,58,43,0.58)]">{blogContent.featured.label}</p>
            <h3 className="font-display text-[2rem] leading-[1.03] max-[700px]:text-[1.75rem]">{blogContent.featured.title}</h3>
            <p className="mt-4 leading-7">{blogContent.featured.body}</p>
          </article>

          <div className="grid grid-cols-3 gap-4 max-[1150px]:grid-cols-2 max-[700px]:grid-cols-1">
            {blogContent.articles.map((article) => (
              <article
                className="stagger-item flex min-h-[12rem] flex-col justify-between rounded-[1.4rem] border border-[rgba(255,250,245,0.7)] bg-[linear-gradient(180deg,rgba(255,251,247,0.94)_0%,rgba(242,233,225,0.92)_100%)] p-5 shadow-[0_24px_44px_rgba(34,41,30,0.12)]"
                key={article.title}
              >
                <p className="mb-3 text-[0.72rem] uppercase tracking-[0.16em] text-[rgba(46,58,43,0.58)]">{article.category}</p>
                <h3 className="font-display text-[2rem] leading-[1.03] max-[700px]:text-[1.75rem]">{article.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
