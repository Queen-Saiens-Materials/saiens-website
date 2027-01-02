import type { Root } from "mdast";

type ArticleNode = {
  type: string;
  children?: ArticleNode[];
  data?: { hProperties?: Record<string, unknown> };
};

/** Mark the first image in document order before React renders components. */
export function remarkFirstArticleImage() {
  return (tree: Root): Root => {
    let found = false;

    function mark(node: ArticleNode): ArticleNode {
      if (node.type === "footnoteDefinition") return node;
      if ((node.type === "image" || node.type === "imageReference") && !found) {
        found = true;
        return {
          ...node,
          data: {
            ...node.data,
            hProperties: { ...node.data?.hProperties, "data-article-first-image": true },
          },
        };
      }

      if (node.children) {
        return { ...node, children: node.children.map((child) => mark(child) as typeof child) };
      }
      return node;
    }

    return mark(tree as ArticleNode) as Root;
  };
}
