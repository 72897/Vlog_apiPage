import { useSearchParams } from "react-router-dom";
import { pageNumbers } from "../posts";

export default function Pagination({ page, totalPages }) {
  const [, setParams] = useSearchParams();
  if (!totalPages || totalPages < 2) return null;

  const go = (next) => {
    setParams({ page: next });
    window.scrollTo({ top: 0 });
  };
  const button = "border-2 border-gray-300 dark:border-gray-700 py-1 px-4 rounded-md disabled:opacity-40";

  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center gap-3 py-4">
      <button onClick={() => go(page - 1)} disabled={page <= 1} className={button}>Previous</button>
      {pageNumbers(page, totalPages).map((n, i) =>
        n === 0 ? (
          <span key={`gap${i}`}>…</span>
        ) : (
          <button key={n} onClick={() => go(n)} aria-current={n === page ? "page" : undefined} aria-label={`Page ${n}`} className={n === page ? "font-bold underline" : ""}>
            {n}
          </button>
        )
      )}
      <button onClick={() => go(page + 1)} disabled={page >= totalPages} className={button}>Next</button>
      <p className="text-sm font-semibold ml-auto">Page {page} of {totalPages}</p>
    </nav>
  );
}
