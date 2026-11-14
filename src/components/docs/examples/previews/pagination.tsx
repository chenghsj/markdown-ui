import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const notes = [
  "Getting started",
  "Project structure",
  "Working with components",
  "Choosing a theme",
  "Keyboard navigation",
  "Preparing for deployment",
];
const pageSize = 2;

export default function Preview() {
  const params = new URLSearchParams(window.location.search);
  const totalPages = Math.ceil(notes.length / pageSize);
  const requestedPage = Number(params.get("page") ?? 1);
  const page = Number.isInteger(requestedPage)
    ? Math.min(totalPages, Math.max(1, requestedPage))
    : 1;
  const pageHref = (value: number) => {
    const next = new URLSearchParams(params);
    next.set("page", String(value));
    return `?${next.toString()}#preview`;
  };
  return (
    <div className="grid gap-4">
      <ul aria-label="Notes on this page" className="grid gap-2 text-sm">
        {notes.slice((page - 1) * pageSize, page * pageSize).map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={page > 1 ? pageHref(page - 1) : undefined}
              aria-disabled={page === 1}
              tabIndex={page === 1 ? -1 : undefined}
              className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
            />
          </PaginationItem>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (value) => (
              <PaginationItem key={value}>
                <PaginationLink
                  href={pageHref(value)}
                  isActive={value === page}
                >
                  {value}
                </PaginationLink>
              </PaginationItem>
            ),
          )}
          <PaginationItem>
            <PaginationNext
              href={page < totalPages ? pageHref(page + 1) : undefined}
              aria-disabled={page === totalPages}
              tabIndex={page === totalPages ? -1 : undefined}
              className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p role="status" className="text-center">
        Showing page {page} of {totalPages}
      </p>
    </div>
  );
}
