import type { ComponentProps } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownView({ content }: { content: string }) {
  return (
    <div className="prose-materi">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: (props: ComponentProps<"a">) => (
            <a {...props} target="_blank" rel="noopener noreferrer" />
          ),
          table: (props: ComponentProps<"table">) => (
            <div className="overflow-x-auto">
              <table {...props} />
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
