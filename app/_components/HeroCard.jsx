import Image from "@/app/_components/PostImage";
import { format } from "date-fns";
import Link from "next/link";
import { FALLBACK_COVER } from "@/app/_lib/images";

function HeroCard({ post }) {
  return (
    <Link href={`/thoughts/${post.slug}`} className="home-hero_card">
      <Image
        src={post.coverImage || FALLBACK_COVER}
        alt={post.title}
        fill
        sizes="(max-width: 763px) 100vw, 50vw"
      />

      <div className="home-hero_card-info">
        <p className="date">{format(post.createdAt, "do MMMM yyyy")}</p>
        <h3>{post.title}</h3>
        {post.excerpt && <p className="desc">{post.excerpt}</p>}
      </div>
    </Link>
  );
}

export default HeroCard;
