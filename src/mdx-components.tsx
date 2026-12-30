import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 text-2xl font-semibold tracking-tight text-balance" {...props} />
  ),
  h3: (props) => <h3 className="mt-8 text-xl font-semibold" {...props} />,
  p: (props) => <p className="mt-5 leading-relaxed text-foreground/85" {...props} />,
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-5 text-foreground/85 marker:text-primary" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-5 text-foreground/85 marker:text-primary" {...props} />
  ),
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  a: (props) => <a className="text-primary underline underline-offset-4" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
