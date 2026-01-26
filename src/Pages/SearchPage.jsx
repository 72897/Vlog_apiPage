import { useSearchParams } from "react-router-dom";
import { getEveryPost } from "../api";
import { searchPosts, sortPosts } from "../posts";
import useLoad from "../useLoad";
import PostList from "../components/PostList";
import Status from "../components/Status";

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const order = params.get("sort") ?? "";
  const load = useLoad(getEveryPost, "all");

  return (
    <Status {...load}>
      {() => {
        const found = searchPosts(load.data, query);
        return (
          <>
            <h1 className="font-bold text-xl">{found.length} results for &quot;{query}&quot;</h1>
            <label className="block my-3">
              Order{" "}
              <select
                value={order}
                onChange={(event) => setParams({ q: query, sort: event.target.value }, { replace: true })}
                className="border border-gray-400 rounded-md px-2 py-1 bg-white dark:bg-gray-900"
              >
                <option value="">As published</option>
                <option value="new">Newest first</option>
                <option value="old">Oldest first</option>
                <option value="title">Title</option>
              </select>
            </label>
            <PostList posts={sortPosts(found, order)} empty="Nothing matches. Try fewer words." />
          </>
        );
      }}
    </Status>
  );
}
