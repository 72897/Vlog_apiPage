export function searchPosts(posts, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return posts.filter((post) => {
    const text = [post.title, post.author, post.category, post.content, ...post.tags].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function readingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

// Links use "-" for spaces, as they did before
export const toSlug = (name) => encodeURIComponent(name.replaceAll(" ", "-"));
export const fromSlug = (slug) => slug.replaceAll("-", " ");
