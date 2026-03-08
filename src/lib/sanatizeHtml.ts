// lib/sanitizeEmailHtml.ts
import sanitizeHtml, { IOptions } from "sanitize-html";

export function sanitizeEmailHtml(
  dirtyHtml: string | null | undefined,
): string {
  const input = typeof dirtyHtml === "string" ? dirtyHtml : "";

  const options: IOptions = {
    allowedTags: [
      "p",
      "b",
      "i",
      "strong",
      "em",
      "a",
      "ul",
      "ol",
      "li",
      "br",
      "img",
      "h1",
      "h2",
      "h3",
      "blockquote",
    ],

    allowedAttributes: {
      a: ["href", "target"],
      img: ["src", "alt", "width", "height"],
    },

    allowedSchemes: ["http", "https", "mailto"],

    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        target: "_blank",
        rel: "noopener noreferrer",
      }),
    },
  };

  return sanitizeHtml(input, options);
}
