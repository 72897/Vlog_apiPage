import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { readingTime, toSlug } from "../posts";
import ShareButton from "./ShareButton";

const formatDate = (date) => {
  const day = new Date(`${date}T00:00:00`);
  return Number.isNaN(day.getTime()) ? date : day.toLocaleDateString("en-IN", { dateStyle: "long" });
};

const BlogDetails = ({ post }) => {
  const { isBookmarked, toggleBookmark, seen } = useApp();
  const saved = isBookmarked(post.id);

  return (
    <article className="py-5 border-b border-gray-200 dark:border-gray-800 flex flex-col gap-y-2">
      <div className="flex items-start gap-3">
        <h2 className="font-bold text-lg mr-auto">
          <Link to={`/blog/${post.id}`} className="hover:underline">{post.title}</Link>
        </h2>
        <button
          onClick={() => toggleBookmark(post)}
          aria-pressed={saved}
          aria-label={saved ? `Remove bookmark for ${post.title}` : `Bookmark ${post.title}`}
          className="text-xl leading-none"
        >
          {saved ? "\u2605" : "\u2606"}
        </button>
      </div>
      <p className="text-sm">
        By <span className="italic">{post.author}</span> on{" "}
        <Link to={`/categories/${toSlug(post.category)}`} className="underline font-bold">{post.category}</Link>
      </p>
      <p className="text-sm">{formatDate(post.date)}, {readingTime(post.content)}{seen.includes(post.id) && ", already read"}</p>
      <p>{post.content}</p>
      <ShareButton post={post} />
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {post.tags.map((tag) => (
          <Link key={tag} to={`/tags/${toSlug(tag)}`} className="text-xs font-semibold underline text-blue-700 dark:text-blue-300">
            #{tag}
          </Link>
        ))}
      </div>
    </article>
  );
};

export default BlogDetails;
