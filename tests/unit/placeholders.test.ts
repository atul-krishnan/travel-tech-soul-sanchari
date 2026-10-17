import { describe, expect, it } from "vitest";
import { findDataTodos, findPlaceholders } from "../../scripts/check-placeholders.mjs";

describe("placeholder check", () => {
  it("finds TODO(content) markers, including in HTML comments", () => {
    expect(findPlaceholders("<p>Hi</p><!-- TODO(content): add credit -->")).toEqual(["TODO(content): add credit"]);
  });

  it("finds bracketed placeholders in visible text", () => {
    const hits = findPlaceholders("<p>By Atul · [Date]</p><figcaption>[Caption: village]</figcaption><p>[privacy contact email]</p>");
    expect(hits).toEqual(["[Date]", "[Caption: village]", "[privacy contact email]"]);
  });

  it("ignores brackets inside scripts, styles and SVG", () => {
    const html = `<script type="application/ld+json">{"a":["Date"]}</script><style>a[href]{}</style><svg><text>[Axis]</text></svg><p>Clean</p>`;
    expect(findPlaceholders(html)).toEqual([]);
  });

  it("flags data files that still carry a todo", () => {
    expect(findDataTodos({ source: "x", todo: "Replace with IMD normals" }, "rain.json")).toEqual(["rain.json.todo: Replace with IMD normals"]);
    expect(findDataTodos({ source: "x" }, "ok.json")).toEqual([]);
  });
});
