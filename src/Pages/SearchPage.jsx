import { useSearchParams } from "react-router-dom";
import { getEveryPost } from "../api";
import { searchPosts } from "../posts";
import useLoad from "../useLoad";
import PostList from "../components/PostList";
import Status from "../components/Status";

export default function SearchPage() {
  const query = useSearchParams()[0].get("q") ?? "";
  const load = useLoad(getEveryPost, "all");

  return (
    <Status {...load}>
      {() => {
        const found = searchPosts(load.data, query);
        return (
          <>
            <h1 className="font-bold text-xl">{found.length} results for &quot;{query}&quot;</h1>
            <PostList posts={found} empty="Nothing matches. Try fewer words." />
          </>
        );
      }}
    </Status>
  );
}
