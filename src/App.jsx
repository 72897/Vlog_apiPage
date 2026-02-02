import { Link, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import BlogPage from "./Pages/BlogPage";
import BookmarksPage from "./Pages/BookmarksPage";
import PostsPage from "./Pages/PostsPage";
import SearchPage from "./Pages/SearchPage";
import TopicsPage from "./Pages/TopicsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<PostsPage />} />
        <Route path="/blog/:blogId" element={<BlogPage />} />
        <Route path="/tags/:tag" element={<PostsPage />} />
        <Route path="/categories/:category" element={<PostsPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="/topics" element={<TopicsPage />} />
        <Route
          path="*"
          element={
            <p className="py-20 text-center">
              This page does not exist. <Link to="/" className="underline">Go to all posts</Link>
            </p>
          }
        />
      </Route>
    </Routes>
  );
}
