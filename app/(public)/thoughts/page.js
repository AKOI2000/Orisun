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
    <>
      <section className="page-hero">
        <h1 className="page-hero-heading">Thoughts.</h1>
        <ThoughtsLayout page={currentPage} />
      </section>
    </>
  );
}

export default page;
