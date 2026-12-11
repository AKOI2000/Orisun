import Link from "next/link";
import { format } from "date-fns";
import { getAllPosts } from "@/lib/posts";
import Image from "@/app/_components/PostImage";
import { FALLBACK_COVER } from "@/app/_lib/images";

const RECENT_COUNT = 5;

// Longer titles get a smaller size so they don't swamp the panel.
function titleSizeClass(title) {
  if (title.length > 48) return "home-hero__title--long";
  if (title.length > 24) return "home-hero__title--medium";
  return "";
}

function formatDate(date) {
  return format(date, "do MMMM yyyy");
}

async function HomeHero() {
  const posts = await getAllPosts();
  const [latest, ...older] = posts;
  const recent = older.slice(0, RECENT_COUNT);

  if (!latest) {
    return (
      <section className="page-hero">
        <p className="home-empty">Nothing published yet.</p>
      </section>
    );
  }

  return (
    <section className="page-hero">
      {/* The whole panel is one link; "Read the thought" is styled text,
          not a second link, so there's no nested interactive element. */}
      <Link href={`/thoughts/${latest.slug}`} className="home-hero">
        <Image
          src={latest.coverImage || FALLBACK_COVER}
          alt=""
          fill
          preload
          sizes="(max-width: 1440px) 100vw, 1300px"
          className="home-hero__image"
        />

        <div className="home-hero__top">
          <span className="home-hero__pill">Latest thought</span>
          <time className="home-hero__pill" dateTime={new Date(latest.createdAt).toISOString()}>
            {formatDate(latest.createdAt)}
          </time>
        </div>

        <div className="home-hero__content">
          <h2 className={`home-hero__title ${titleSizeClass(latest.title)}`}>
            {latest.title}
          </h2>
          <div className="home-hero__side">
            {latest.excerpt && <p className="home-hero__excerpt">{latest.excerpt}</p>}
            <span className="home-hero__cta">
              Read the thought <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </Link>

      {recent.length > 0 && (
        <section className="home-recent" aria-labelledby="home-recent-heading">
          <div className="home-recent__head">
            <h2 id="home-recent-heading">Recent thoughts</h2>
            <Link href="/thoughts" className="home-recent__all">
              View all <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ol className="home-recent__list">
            {recent.map((post, index) => (
              <li key={post.id}>
                <Link href={`/thoughts/${post.slug}`} className="home-recent__row">
                  {/* Numbering continues from the hero post (01). */}
                  <span className="home-recent__num" aria-hidden="true">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <span className="home-recent__title">{post.title}</span>
                  <time
                    className="home-recent__date"
                    dateTime={new Date(post.createdAt).toISOString()}
                  >
                    {formatDate(post.createdAt)}
                  </time>
                  <span className="home-recent__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </section>
  );
}

export default HomeHero;
