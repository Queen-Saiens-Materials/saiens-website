/** Extract a concise, readable summary from article markdown. */
export function plainTextExcerpt(markdown: string, maxLength = 100): string {
  const text = markdown
    .replace(/^(?![^\r\n]*[。！？])[^\r\n]*\bPhoto Credit\s*[:：][^\r\n]*$/gmi, " ")
    .replace(/^[ \t]*#{1,6}[ \t]+[^\r\n]*$/gm, " ")
    .replace(/^[ \t]*_[^_\r\n]+_[ \t]*$/gm, " ")
    .replace(/^[ \t]*\|[^\r\n]*$/gm, " ")
    .replace(/^[ \t]*-{3,}[ \t]*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[A-Za-z/][^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .replace(/([。！？]) (?=[^\x00-\x7F])/g, "$1")
    .trim();

  const characters = Array.from(text);
  if (characters.length <= maxLength) return text;
  const prefix = characters.slice(0, maxLength);
  const lastSentence = Math.max(prefix.lastIndexOf("。"), prefix.lastIndexOf("！"), prefix.lastIndexOf("？"));
  if (lastSentence >= Math.floor(maxLength * 0.8)) return prefix.slice(0, lastSentence + 1).join("");
  return prefix.join("").replace(/[\s\p{P}]+$/u, "") + "…";
}

export function articleDescription(title: string, excerpt: string, body: string): string {
  const summary = excerpt.trim();
  return summary && summary !== title.trim()
    ? summary
    : plainTextExcerpt(body) || title;
}
