import { Link } from "react-router-dom";
import { getEveryPost } from "../api";
import { countNames, toSlug } from "../posts";
import useLoad from "../useLoad";
import Status from "../components/Status";

const Group = ({ title, path, names }) => (
  <section className="mb-8">
    <h2 className="font-bold text-xl">{title}</h2>
    <ul className="flex flex-wrap gap-2 mt-3">
      {names.map(({ name, count }) => (
        <li key={name}>
          <Link to={`/${path}/${toSlug(name)}`} className="block border border-gray-400 rounded-full px-3 py-1 hover:underline">
            {name} ({count})
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default function TopicsPage() {
  const load = useLoad(getEveryPost, "all");
  return (
    <Status {...load}>
      {() => (
        <>
          <Group title="Categories" path="categories" names={countNames(load.data, (post) => [post.category])} />
          <Group title="Tags" path="tags" names={countNames(load.data, (post) => post.tags)} />
        </>
      )}
    </Status>
  );
}
