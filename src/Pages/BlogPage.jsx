import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getPost } from "../api";
import useLoad from "../useLoad";
import BlogDetails from "../components/BlogDetails";
import PostList from "../components/PostList";
import Status from "../components/Status";

const BlogPage = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const load = useLoad((signal) => getPost(blogId, signal), blogId);
  const { markSeen } = useApp();
  const openId = load.data?.blog?.id;

  useEffect(() => {
    if (openId) markSeen(openId);
  }, [openId, markSeen]);

  return (
    <>
      <button className="border-2 border-gray-300 dark:border-gray-700 py-1 px-4 rounded-md" onClick={() => navigate(-1)}>
        Back
      </button>
      <Status {...load}>
        {() =>
          load.data.blog ? (
            <>
              <BlogDetails post={load.data.blog} />
              <h2 className="font-bold text-xl mt-8">Related posts</h2>
              <PostList posts={load.data.relatedBlogs ?? []} empty="No related posts" />
            </>
          ) : (
            <p className="py-20 text-center">This post does not exist.</p>
          )
        }
      </Status>
    </>
  );
};

export default BlogPage;
