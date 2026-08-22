const API = "https://codehelp-apis.vercel.app/api";

async function getJson(path, signal) {
  const res = await fetch(`${API}/${path}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export function getPosts({ page = 1, tag, category }, signal) {
  const params = new URLSearchParams({ page });
  if (tag) params.set("tag", tag);
  if (category) params.set("category", category);
  return getJson(`get-blogs?${params}`, signal);
}

export const getPost = (id, signal) => getJson(`get-blog?${new URLSearchParams({ blogId: id })}`, signal);

let everyPost;
/** The API has no search, so all pages are fetched once and searched in the browser. */
export function getEveryPost() {
  everyPost ??= (async () => {
    const first = await getPosts({ page: 1 });
    const rest = await Promise.all(
      Array.from({ length: Math.max(0, first.totalPages - 1) }, (_, i) => getPosts({ page: i + 2 }))
    );
    return [first, ...rest].flatMap((page) => page.posts);
  })().catch((error) => {
    everyPost = undefined; // so the next search tries again
    throw error;
  });
  return everyPost;
}
