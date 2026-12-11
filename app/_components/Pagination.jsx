import Link from "next/link";

// buildHref: (pageNumber) => string - the caller controls the URL shape,
// so filters like ?status= are carried across pages.
function Pagination({ totalPages, page, buildHref }) {
  if (totalPages <= 1) return null;

  return (
    <div className="admin-posts__pagination">
      {page > 1 ? (
        <Link href={buildHref(page - 1)}>← Previous</Link>
      ) : (
        <span className="admin-posts__pagination-disabled">← Previous</span>
      )}

      <span>
        Page {page} of {totalPages}
      </span>

      {page < totalPages ? (
        <Link href={buildHref(page + 1)}>Next →</Link>
      ) : (
        <span className="admin-posts__pagination-disabled">Next →</span>
      )}
    </div>
  );
}

export default Pagination;
