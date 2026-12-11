import { format } from "date-fns";
import Image from "@/app/_components/PostImage";
import Link from "next/link";
import { FALLBACK_COVER } from "@/app/_lib/images";

function ThoughtsCard({ post }) {
  return (
    <>
      <Link href={`/thoughts/${post.slug}`} className="thought-card">
        <div className="thought-card__img-box">
          <Image
            src={post.coverImage || FALLBACK_COVER}
            alt={post.title}
            width={400}
            height={400}
            sizes="(max-width: 763px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="thought-card__info">
          <time className="date" dateTime={new Date(post.createdAt).toISOString()}>
            {format(post.createdAt, "do MMMM yyyy")}
          </time>
          <h2>{post.title}</h2>
          {post.excerpt && <p className="desc">{post.excerpt}</p>}
        </div>
      </Link>
    </>
  );
}

export default ThoughtsCard;
