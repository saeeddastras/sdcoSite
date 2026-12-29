import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="markdown-prose max-w-2xl mx-auto">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: ({ children, ...props }) => (
            <pre dir="ltr" {...props}>
              {children}
            </pre>
          ),
          code: ({ children, ...props }) => (
            <code dir="ltr" {...props}>
              {children}
            </code>
          ),
          table: ({ children, ...props }) => (
            <div className="overflow-x-auto max-w-full my-6 rounded-xl border border-[#E7E1D8]">
              <table {...props}>{children}</table>
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
