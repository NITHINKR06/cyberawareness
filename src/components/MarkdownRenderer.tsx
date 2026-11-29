import ReactMarkdown, { type ExtraProps } from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

// ReactMarkdown supplies an AST node alongside the native element props.
function elementProps<Props extends ExtraProps>(props: Props): Omit<Props, 'node'> {
  const attributes = { ...props };
  delete attributes.node;
  return attributes;
}

export default function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={`prose prose-sm max-w-none dark:prose-invert ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Style headings
          h1: (props) => (
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700" {...elementProps(props)} />
          ),
          h2: (props) => (
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6 mb-3 pb-2 border-b border-gray-200 dark:border-gray-700" {...elementProps(props)} />
          ),
          h3: (props) => (
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-5 mb-2" {...elementProps(props)} />
          ),
          h4: (props) => (
            <h4 className="text-base font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2" {...elementProps(props)} />
          ),
          // Style paragraphs
          p: (props) => (
            <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200 mb-3" {...elementProps(props)} />
          ),
          // Style strong/bold text
          strong: (props) => (
            <strong className="font-bold text-gray-900 dark:text-white" {...elementProps(props)} />
          ),
          // Style lists
          ul: (props) => (
            <ul className="list-disc list-inside mb-4 space-y-1 text-gray-800 dark:text-gray-200" {...elementProps(props)} />
          ),
          ol: (props) => (
            <ol className="list-decimal list-inside mb-4 space-y-1 text-gray-800 dark:text-gray-200" {...elementProps(props)} />
          ),
          li: (props) => (
            <li className="text-sm leading-relaxed ml-4" {...elementProps(props)} />
          ),
          // Style tables
          table: (props) => (
            <div className="overflow-x-auto my-4">
              <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden" {...elementProps(props)} />
            </div>
          ),
          thead: (props) => (
            <thead className="bg-blue-50 dark:bg-blue-900/30" {...elementProps(props)} />
          ),
          tbody: (props) => (
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700" {...elementProps(props)} />
          ),
          tr: (props) => (
            <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors" {...elementProps(props)} />
          ),
          th: (props) => (
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border border-gray-300 dark:border-gray-600" {...elementProps(props)} />
          ),
          td: (props) => (
            <td className="px-4 py-2 text-sm text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600" {...elementProps(props)} />
          ),
          // Style horizontal rules
          hr: (props) => (
            <hr className="my-6 border-t-2 border-dashed border-gray-300 dark:border-gray-600" {...elementProps(props)} />
          ),
          // Style code blocks
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            return isInline ? (
              <code className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded text-xs font-mono" {...elementProps(props)}>
                {children}
              </code>
            ) : (
              <code className="block p-3 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded text-xs font-mono overflow-x-auto my-3" {...elementProps(props)}>
                {children}
              </code>
            );
          },
          // Style blockquotes
          blockquote: (props) => (
            <blockquote className="border-l-4 border-blue-400 dark:border-blue-500 pl-4 italic text-gray-700 dark:text-gray-300 my-4" {...elementProps(props)} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
