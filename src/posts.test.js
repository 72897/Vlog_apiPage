import { expect, test } from "vitest";
import * as rules from "./posts";

const { fromSlug, readingTime, searchPosts, toSlug } = rules;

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
test("sorting returns a new list", () => {
  const list = [{ title: "B", date: "2024-02-01" }, { title: "A", date: "2023-12-01" }, { title: "C", date: "2024-10-01" }];
  const titles = (order) => rules.sortPosts(list, order).map((post) => post.title).join("");
  expect(titles("new")).toBe("CBA");
  expect(titles("old")).toBe("ABC");
  expect(titles("title")).toBe("ABC");
  expect(titles("toString")).toBe("BAC");
  expect(list[0].title).toBe("B");
});
test("names are counted and the most used comes first", () => {
  const list = [{ tags: ["CSS", "Web"] }, { tags: ["Web"] }, { tags: ["AI"] }];
  expect(rules.countNames(list, (post) => post.tags)).toEqual([
    { name: "Web", count: 2 },
    { name: "AI", count: 1 },
    { name: "CSS", count: 1 },
  ]);
});
test("page numbers leave out what is far away", () => {
  expect(rules.pageNumbers(1, 3)).toEqual([1, 2, 3]);
  expect(rules.pageNumbers(5, 20)).toEqual([1, 0, 4, 5, 6, 0, 20]);
  expect(rules.pageNumbers(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  expect(rules.pageNumbers(20, 20)).toEqual([1, 0, 19, 20]);
});
