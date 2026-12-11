import Image from "@/app/_components/PostImage";
import { format } from "date-fns";
import Link from "next/link";
import { FALLBACK_COVER } from "@/app/_lib/images";

function HomeFeaturedCard({ post }) {
  return (
    <Link href={`/thoughts/${post.slug}`} className="featured-card">
      <div className="featured-card__img-box">
        <Image
          src={post.coverImage || FALLBACK_COVER}
          alt={post.title}
          fill
          sizes="(max-width: 763px) 100vw, 25vw"
        />
      </div>
      <div className="featured-card__info">
        <p className="date">{format(post.createdAt, "do MMMM yyyy")}</p>
        <h4>{post.title}</h4>
      </div>
    </Link>
  );
}

export default HomeFeaturedCard;
