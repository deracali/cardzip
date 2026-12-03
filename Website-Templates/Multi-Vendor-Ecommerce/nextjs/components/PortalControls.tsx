"use client";

export function PortalPagination({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}) {
  if (total <= pageSize) return null;
  const pages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  return <nav className="market-pagination" aria-label="Pagination">
    <span>Showing {start}–{end} of {total}</span>
    <div>
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
      <span aria-live="polite">Page {page} of {pages}</span>
      <button type="button" disabled={page === pages} onClick={() => onChange(page + 1)}>Next</button>
    </div>
  </nav>;
}
