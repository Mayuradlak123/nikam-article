import sanitizeHtml from "sanitize-html";

export function isHtmlContent(input: string): boolean {
  const trimmed = input.trim();
  return /^<(p|h[1-6]|div|ul|ol|blockquote|table|pre|figure|img|hr)\b/i.test(trimmed) ||
    /<\/(p|h[1-6]|ul|ol|blockquote|table|pre)>/i.test(trimmed);
}

export function sanitizeRichHtml(dirty: string): string {
  return sanitizeHtml(dirty, {
    allowedTags: [
      "p",
      "br",
      "h2",
      "h3",
      "h4",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "strike",
      "mark",
      "a",
      "ul",
      "ol",
      "li",
      "blockquote",
      "pre",
      "code",
      "hr",
      "img",
      "figure",
      "figcaption",
      "table",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "th",
      "td",
      "div",
      "span",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      th: ["colspan", "rowspan", "align", "style"],
      td: ["colspan", "rowspan", "align", "style"],
      p: ["style"],
      h2: ["id", "style"],
      h3: ["id", "style"],
      h4: ["id", "style"],
      code: ["class"],
    },
    allowedStyles: {
      "*": {
        "text-align": [/^(left|center|right|justify)$/],
      },
    },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
      img: sanitizeHtml.simpleTransform("img", { loading: "lazy" }),
    },
  });
}

export function addHeadingIds(html: string, slugifyFn: (text: string) => string): string {
  return html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, inner) => {
    if (/\bid=/i.test(attrs)) return match;
    const plain = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    const id = slugifyFn(plain);
    return id ? `<${tag}${attrs} id="${id}">${inner}</${tag}>` : match;
  });
}
