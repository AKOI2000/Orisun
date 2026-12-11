import Image from "next/image";
import Link from "next/link";

// Home page intro to the name and the site, linking to the About page.
function AboutSection() {
  return (
    <section className="container home-about-wrap" aria-labelledby="home-about-heading">
      <div className="home-about">
        <div className="home-about__mark">
          <Image
            src="/Orisun.png"
            alt="Orisun"
            width={791}
            height={168}
            sizes="(max-width: 768px) 280px, 380px"
            className="home-about__logo"
          />
          <p className="home-about__ety">
            orí + ìsun <span>/ō.ɾí.ꜜsũ̄/</span>
          </p>
        </div>

        <div className="home-about__body">
          <p className="home-about__tag">How this came about</p>
          <h2 id="home-about-heading" className="home-about__title">
            Welcome to the source.
          </h2>
          <p className="home-about__text">
            Orisun means &ldquo;source&rdquo; in Yoruba, and it&rsquo;s a
            tribute to my late mom. This is not a blog. It is a personal
            journal: a space where thoughts flow without filters.
          </p>
          <Link href="/about" className="home-about__cta">
            About me <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
