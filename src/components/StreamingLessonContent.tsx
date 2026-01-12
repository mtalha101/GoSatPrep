import 'katex/dist/katex.min.css';
import { useEffect, useState } from 'react';
import type { Components } from 'react-markdown';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
// import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { formatTopicName } from '../lib/utils';
import Button from './ui/Button';
import Loading from './ui/Loading';

interface StreamingLessonContentProps {
  content: string;
  isStreaming: boolean;
  nextSubtopic: string | null;
  onContinue: () => void;
  canGoBack: boolean;
  onPrevious: () => void;
  error: string | null;
  onComplete?: () => void;
  isCompleting?: boolean;
}

export default function StreamingLessonContent({
  content,
  isStreaming,
  nextSubtopic,
  onContinue,
  canGoBack,
  onPrevious,
  error,
  onComplete,
  isCompleting = false,
}: StreamingLessonContentProps) {
  const [displayedContent, setDisplayedContent] = useState('');

  // Update displayed content
  useEffect(() => {
    setDisplayedContent(content);
  }, [content]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <div className="text-red-600 dark:text-red-400 text-center">
          <p className="text-lg font-semibold mb-2">Error Loading Lesson</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  // Custom components for markdown rendering
  const markdownComponents: Components = {
    h1: ({ children }) => (
      <h1 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mt-8 mb-4 pb-2 border-b-2 border-primary-500">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white mt-6 mb-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl sm:text-2xl font-heading font-semibold text-gray-900 dark:text-white mt-5 mb-2">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg sm:text-xl font-heading font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2">
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-outside space-y-2 mb-4 text-gray-700 dark:text-gray-300 pl-6 ml-2">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-outside space-y-2 mb-4 text-gray-700 dark:text-gray-300 pl-6 ml-2">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="text-base leading-relaxed pl-2">
        {children}
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary-500 pl-4 py-2 my-4 bg-gray-50 dark:bg-gray-800/50 italic text-gray-700 dark:text-gray-300">
        {children}
      </blockquote>
    ),
    code: ({ inline, className, children, ...props }: any) => {
      if (inline) {
        return (
          <code className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-primary-600 dark:text-primary-400 rounded text-sm font-mono">
            {children}
          </code>
        );
      }
      return (
        <div className="my-4 rounded-lg overflow-hidden">
          <pre className="bg-gray-900 dark:bg-gray-950 p-4 overflow-x-auto">
            <code className="text-sm font-mono text-gray-100" {...props}>
              {children}
            </code>
          </pre>
        </div>
      );
    },
    pre: ({ children }) => <>{children}</>, // Let code component handle the pre tag
    strong: ({ children }) => (
      <strong className="font-bold text-gray-900 dark:text-white">
        {children}
      </strong>
    ),
    em: ({ children }) => (
      <em className="italic text-gray-800 dark:text-gray-200">
        {children}
      </em>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 underline decoration-primary-500/30 hover:decoration-primary-500 transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
    hr: () => (
      <hr className="my-8 border-t-2 border-gray-200 dark:border-gray-800" />
    ),
    table: ({ children }) => (
      <div className="my-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-gray-50 dark:bg-gray-800">
        {children}
      </thead>
    ),
    tbody: ({ children }) => (
      <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
        {children}
      </tbody>
    ),
    th: ({ children }) => (
      <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
        {children}
      </td>
    ),
  };

  return (
    <div className="max-w-none markdown-content">
      <ReactMarkdown
        components={markdownComponents}
        remarkPlugins={[
          remarkGfm,
          [remarkMath, { singleDollarTextMath: true }]
        ]}
        rehypePlugins={[rehypeKatex]}
      >
        {displayedContent}
      </ReactMarkdown>

      {isStreaming && !content && (
        <div className="flex items-center gap-2 my-6">
          <Loading />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Loading lesson content...
          </span>
        </div>
      )}

      {/* Continue/Previous buttons - when there's a next subtopic */}
      {!isStreaming && nextSubtopic && (
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Previous Button */}
            {canGoBack && (
              <Button
                onClick={onPrevious}
                variant="outline"
                className="w-full sm:w-auto"
              >
                ← Previous
              </Button>
            )}

            {/* Spacer for single button centering */}
            {!canGoBack && <div />}

            {/* Continue Button */}
            <Button
              onClick={onContinue}
              className="w-full sm:w-auto"
            >
              Continue to {formatTopicName(nextSubtopic)} →
            </Button>
          </div>
        </div>
      )}

      {/* Complete button - when on last subtopic */}
      {!isStreaming && !nextSubtopic && content && (
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Previous Button */}
            {canGoBack && (
              <Button
                onClick={onPrevious}
                variant="outline"
                className="w-full sm:w-auto"
                disabled={isCompleting}
              >
                ← Previous
              </Button>
            )}

            {/* Spacer for single button centering */}
            {!canGoBack && <div />}

            {/* Complete Lesson Button */}
            {onComplete && (
              <Button
                onClick={onComplete}
                variant="primary"
                className="w-full sm:w-auto bg-secondary-600 hover:bg-secondary-700 text-white"
                disabled={isCompleting}
              >
                {isCompleting ? 'Completing...' : 'Complete Lesson ✓'}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

