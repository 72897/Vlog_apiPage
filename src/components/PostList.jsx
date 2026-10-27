import BlogDetails from "./BlogDetails";

export default function PostList({ posts, empty = "No posts found" }) {
  if (posts.length === 0) return <p className="py-20 text-center text-xl font-semibold">{empty}</p>;
  return posts.map((post) => <BlogDetails key={post.id} post={post} />);
}
