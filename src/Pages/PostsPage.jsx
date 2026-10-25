import { useParams, useSearchParams } from "react-router-dom";
import { getPosts } from "../api";
import { fromSlug } from "../posts";
import useLoad from "../useLoad";
import Pagination from "../components/Pagination";
import PostList from "../components/PostList";
import Status from "../components/Status";

/** The home page, and the pages for one tag or one category. */
export default function PostsPage() {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);
  const tag = params.tag && fromSlug(params.tag);
  const category = params.category && fromSlug(params.category);
  const load = useLoad((signal) => getPosts({ page, tag, category }, signal), `${page}|${tag}|${category}`);

  return (
    <>
      {tag && <h1 className="font-bold text-xl">Posts tagged #{tag}</h1>}
      {category && <h1 className="font-bold text-xl">Posts on {category}</h1>}
      <Status {...load}>
        {() => (
          <>
            <PostList posts={load.data.posts ?? []} />
            <Pagination page={page} totalPages={load.data.totalPages} />
          </>
        )}
      </Status>
    </>
  );
}
