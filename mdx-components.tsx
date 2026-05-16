import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children, ...props }) => (
      <h2
        className="font-serif text-2xl sm:text-3xl text-text mt-14 mb-5 tracking-[-0.01em]"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        className="font-serif text-xl sm:text-2xl text-text mt-10 mb-4"
        {...props}
      >
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p
        className="text-text-dim text-lg leading-[1.75] my-5 max-w-[68ch]"
        {...props}
      >
        {children}
      </p>
    ),
    a: ({ children, ...props }) => (
      <a
        className="text-text underline decoration-text-faint underline-offset-4 hover:decoration-accent hover:text-accent transition-colors"
        {...props}
      >
        {children}
      </a>
    ),
    ul: ({ children, ...props }) => (
      <ul
        className="list-disc list-outside ml-5 space-y-2 text-text-dim text-lg leading-relaxed my-6 max-w-[68ch] marker:text-text-faint"
        {...props}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        className="list-decimal list-outside ml-5 space-y-2 text-text-dim text-lg leading-relaxed my-6 max-w-[68ch] marker:text-text-faint marker:font-mono marker:text-sm"
        {...props}
      >
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="pl-2" {...props}>
        {children}
      </li>
    ),
    strong: ({ children, ...props }) => (
      <strong className="text-text font-semibold" {...props}>
        {children}
      </strong>
    ),
    em: ({ children, ...props }) => (
      <em className="text-text-dim italic" {...props}>
        {children}
      </em>
    ),
    code: ({ children, ...props }) => (
      <code
        className="font-mono text-[0.92em] bg-surface px-1.5 py-0.5 border border-border text-text"
        {...props}
      >
        {children}
      </code>
    ),
    pre: ({ children, ...props }) => (
      <pre
        className="font-mono text-sm bg-surface border border-border p-5 overflow-x-auto my-8 max-w-full leading-relaxed"
        {...props}
      >
        {children}
      </pre>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="border-l-2 border-accent pl-6 my-8 text-text italic max-w-[60ch]"
        {...props}
      >
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-12 border-border" />,
    ...components,
  };
}
