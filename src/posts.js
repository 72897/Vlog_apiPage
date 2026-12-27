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

const compare = {
  new: (a, b) => b.date.localeCompare(a.date),
  old: (a, b) => a.date.localeCompare(b.date),
  title: (a, b) => a.title.localeCompare(b.title),
};
/** Dates are "2024-05-31", so comparing the texts is enough. An unknown order changes nothing. */
export const sortPosts = (posts, order) => (Object.hasOwn(compare, order) ? posts.toSorted(compare[order]) : posts);

/** [{ name, count }] with the most used names first. "read" returns the names of one post. */
export function countNames(posts, read) {
  const counts = new Map();
  for (const post of posts) for (const name of read(post)) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** 1 … 4 5 6 … 20. A 0 stands for a gap. */
export function pageNumbers(page, total) {
  const wanted = [1, page - 1, page, page + 1, total].filter((n) => n >= 1 && n <= total);
  const pages = [...new Set(wanted)].sort((a, b) => a - b);
  return pages.flatMap((n, i) => (i && n - pages[i - 1] === 2 ? [n - 1, n] : i && n - pages[i - 1] > 2 ? [0, n] : [n]));
}
