import type { MDXComponents } from "mdx/types";
import { components } from "@/components/mdx-components";

export function useMDXComponents(mdxComponents: MDXComponents): MDXComponents {
  return {
    ...mdxComponents,
    ...components,
  };
}
