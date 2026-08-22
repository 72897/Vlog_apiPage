import { expect, test } from "vitest";
import { fromSlug, readingTime, searchPosts, toSlug } from "./posts";

const posts = [
  { title: "AI trends", author: "Jane", category: "AI", tags: ["Neural Networks"], content: "New models" },
  { title: "Clean code", author: "Sam", category: "Software", tags: ["Testing"], content: "Write tests" },
];

test("search needs every word and looks at tags and authors", () => {
  expect(searchPosts(posts, "jane neural")).toEqual([posts[0]]);
  expect(searchPosts(posts, "jane testing")).toEqual([]);
  expect(searchPosts(posts, "   ")).toEqual([]);
});
test("reading time is at least a minute", () => {
  expect(readingTime("short")).toBe("1 min read");
  expect(readingTime("word ".repeat(600))).toBe("3 min read");
});
test("names survive the trip through a link", () => {
  expect(fromSlug(decodeURIComponent(toSlug("Natural Language Processing")))).toBe("Natural Language Processing");
  expect(toSlug("C# / .NET")).toBe("C%23-%2F-.NET");
});
