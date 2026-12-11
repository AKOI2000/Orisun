import ThoughtsLayout from "@/app/_components/ThoughtsLayout";

export const metadata = {
  title: "Thoughts",
  description: "All entries from Orisun, newest first.",
  alternates: {
    canonical: "/thoughts",
  },
};

async function page({ searchParams }) {
  const { page } = await searchParams;
  // Only accept a sane whole number - a negative, fractional or infinite
  // page would become an invalid `skip` and make Prisma throw.
  const requestedPage = Math.floor(Number(page));
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, 100_000)
      : 1;

  return (
    <section className="thoughts-page page-hero">
      <header className="thoughts-page__intro">
        <p className="thoughts-page__eyebrow">The journal</p>
        <h1>Thoughts<span>.</span></h1>
        <p className="thoughts-page__description">
          Notes on the things I love, the things I notice, and whatever else
          finds its way here.
        </p>
      </header>
        <ThoughtsLayout page={currentPage} />
    </section>
  );
}

export default page;
