import { createContext, useCallback, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

function readList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? [];
  } catch {
    return [];
  }
}

export default function AppContextProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => readList("bookmarks"));
  const [seen, setSeen] = useState(() => readList("seenPosts"));
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("seenPosts", JSON.stringify(seen));
  }, [seen]);
  const markSeen = useCallback((id) => setSeen((prev) => (prev.includes(id) ? prev : [id, ...prev].slice(0, 500))), []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const [size, setSize] = useState(() => localStorage.getItem("textSize") || "100%");
  useEffect(() => {
    document.documentElement.style.fontSize = size; // every size in the design is relative to this one
    localStorage.setItem("textSize", size);
  }, [size]);

  const toggleTheme = () => {
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(!dark);
  };
  const isBookmarked = (id) => bookmarks.some((post) => post.id === id);
  // The whole post is kept, so bookmarks can be read without the API
  const toggleBookmark = (post) =>
    setBookmarks((prev) => (prev.some((p) => p.id === post.id) ? prev.filter((p) => p.id !== post.id) : [post, ...prev]));

  return (
    <AppContext.Provider value={{ bookmarks, isBookmarked, toggleBookmark, seen, markSeen, dark, toggleTheme, size, setSize }}>
      {children}
    </AppContext.Provider>
  );
}
