import PostList from "../components/PostList";
import { useApp } from "../context/AppContext";

export default function BookmarksPage() {
  const { bookmarks } = useApp();
  return (
    <>
      <h1 className="font-bold text-xl">Bookmarks</h1>
      <PostList posts={bookmarks} empty="You have not saved any posts yet" />
    </>
  );
}
