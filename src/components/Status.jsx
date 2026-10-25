import Spinner from "./Spinner";

/** Shows a spinner or an error, and the children once the data has arrived. */
export default function Status({ status, retry, children }) {
  if (status === "loading")
    return (
      <div className="py-20 flex justify-center" role="status" aria-label="Loading">
        <Spinner />
      </div>
    );
  if (status === "failed")
    return (
      <div className="py-20 text-center" role="alert">
        <p>The posts could not be loaded.</p>
        <button onClick={retry} className="mt-3 border border-gray-400 rounded-md px-4 py-1">Try again</button>
      </div>
    );
  return children();
}
