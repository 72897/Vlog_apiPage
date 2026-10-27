import { useSearchParams } from "react-router-dom";

export default function Pagination({ page, totalPages }) {
  const [, setParams] = useSearchParams();
  if (!totalPages || totalPages < 2) return null;

  const go = (next) => {
    setParams({ page: next });
    window.scrollTo({ top: 0 });
  };
  const button = "border-2 border-gray-300 dark:border-gray-700 py-1 px-4 rounded-md disabled:opacity-40";

  return (
    <nav aria-label="Pages" className="flex items-center gap-x-3 py-4">
      <button onClick={() => go(page - 1)} disabled={page <= 1} className={button}>Previous</button>
      <button onClick={() => go(page + 1)} disabled={page >= totalPages} className={button}>Next</button>
      <p className="text-sm font-semibold ml-auto">Page {page} of {totalPages}</p>
    </nav>
  );
}
