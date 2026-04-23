import { useState } from "react";

/** Opens the share menu of the device. Browsers without one copy the link. */
export default function ShareButton({ post }) {
  const [message, setMessage] = useState("");

  async function share() {
    const url = new URL(`/blog/${post.id}`, window.location.origin).href;
    try {
      if (navigator.share) await navigator.share({ title: post.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setMessage("Link copied");
      }
    } catch (error) {
      if (error.name !== "AbortError") setMessage("Sharing did not work"); // AbortError: the menu was closed
    }
  }

  return (
    <span className="text-sm">
      <button onClick={share} aria-label={`Share ${post.title}`} className="underline">Share</button>{" "}
      <span role="status">{message}</span>
    </span>
  );
}
