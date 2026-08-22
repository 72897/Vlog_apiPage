import { useEffect, useState } from "react";

/** Runs load(signal) whenever key changes. A late answer for an old key is ignored. */
export default function useLoad(load, key) {
  const [state, setState] = useState({ key: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ key, status: "loading" });
    load(controller.signal).then(
      (data) => !controller.signal.aborted && setState({ key, status: "ready", data }),
      () => !controller.signal.aborted && setState({ key, status: "failed" })
    );
    return () => controller.abort();
  }, [key, attempt]);

  return {
    status: state.key === key ? state.status : "loading",
    data: state.key === key ? state.data : undefined,
    retry: () => setAttempt((n) => n + 1),
  };
}
