import React from 'react';
import { remark } from 'remark';
import remarkRehype from 'remark-rehype';
import rehypeReact from 'rehype-react';
import rehypePrism from 'rehype-prism-plus';

export function markdownToComponent(md: string) {
  return remark()
    .use(remarkRehype)
    .use(rehypePrism, { ignoreMissing: true })
    .use(rehypeReact, {
      createElement: React.createElement,
      components: {
        // You can customize components here
      },
    })
    .processSync(md).result as React.ReactNode;
}
