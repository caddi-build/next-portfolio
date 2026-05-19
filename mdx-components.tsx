import type { MDXComponents } from 'mdx/types';

// Use the default mdx renderer. Override per-element if you want custom
// typography (e.g. a fancy <h1> or syntax-highlighted <code>).
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
  };
}
