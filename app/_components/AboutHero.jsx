import Image from "next/image";

function AboutHero() {
  return (
    <>
      <section className="page-hero">
        <div className="about-hero" aria-labelledby="about-hero-title">
          <Image
            className="about-hero__image"
            src="/ben-weber-uj3OTNT0sRM-unsplash.webp"
            alt="A newsstand on a New York subway platform"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 92vw"
          />
          <div className="about-hero__shade" />
          <div className="about-hero__content">
            <div>
              <span className="about-hero__eyebrow">About Orisun</span>
              <h1 id="about-hero-title">From vision to<br /> “Thoughts”.</h1>
            </div>
            <p>Orisun reminds me of where I come from, the values I hold, and the need to always return to something true.</p>
          </div>
        </div>
      </section>

      <section className="about-journey container" aria-labelledby="about-journey-title">
        <div className="section-header">
          <h6>The journey</h6>
          <h2 id="about-journey-title">It started at 3am.</h2>
        </div>
        <div className="about-text">
          <p>It was around 3am, the most crucial hour in every creative’s life, when the name Orisun came to me. You could interpret it as “source” or “origin” in Yoruba, but for me, it’s more than just a translation. It’s a wordplay, a tribute. I took it from my late mom’s name, and in that moment, it became something sacred.</p>
          <p>This is not a blog, it is a personal journal that y’all get to read. I wanted to build a space. A space where thoughts flow without filters.</p>
          <p>As a full stack developer, I’m used to creating things for people. Interfaces, APIs, features. But I wanted to create something for me. Somewhere I could journal my thoughts, about things I love (sports, tech, music) and the weird, random thoughts that hit when no one’s watching.</p>
          <p>If you are here reading this, welcome to the source. Welcome to my thoughts, and do not panic or unfriend me.</p>
        </div>
      </section>
    </>
  );
}

export default AboutHero;
