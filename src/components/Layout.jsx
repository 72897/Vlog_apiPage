import { useNavigate, Link, Outlet, useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Layout() {
  const { bookmarks, dark, toggleTheme, size, setSize } = useApp();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get("q") ?? "";

  function submit(event) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("q").trim();
    navigate(text ? `/search?${new URLSearchParams({ q: text })}` : "/");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 border-b-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="max-w-[720px] w-11/12 mx-auto py-3 flex flex-wrap items-center gap-3">
          <Link to="/" className="font-bold text-2xl uppercase mr-auto">Kunal Blogs</Link>
          <Link to="/topics" className="underline">Topics</Link>
          <Link to="/bookmarks" className="underline">Bookmarks ({bookmarks.length})</Link>
          <button onClick={toggleTheme} className="border border-gray-400 rounded-md px-3 py-1">
            {dark ? "Light mode" : "Dark mode"}
          </button>
          <select
            aria-label="Text size"
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="border border-gray-400 rounded-md px-2 py-1 bg-white dark:bg-gray-900"
          >
            <option value="100%">Normal text</option>
            <option value="115%">Large text</option>
            <option value="130%">Very large text</option>
          </select>
          <form onSubmit={submit} role="search" className="w-full flex gap-2">
            <input
              key={query}
              name="q"
              type="search"
              defaultValue={query}
              aria-label="Search all posts"
              placeholder="Search all posts"
              className="grow border border-gray-400 rounded-md px-3 py-1"
            />
            <button className="border border-gray-400 rounded-md px-3 py-1">Search</button>
          </form>
        </div>
      </header>
      <main className="max-w-[720px] w-11/12 mx-auto py-6 grow">
        <Outlet />
      </main>
    </div>
  );
}
