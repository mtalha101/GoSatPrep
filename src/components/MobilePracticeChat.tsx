import 'katex/dist/katex.min.css';
import { Bot, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Components } from 'react-markdown';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { useAuth } from '../contexts/AuthContext';
import { chatPracticeTestStream } from '../lib/assessments';
import Button from './ui/Button';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface MobilePracticeChatProps {
    practiceTestId: string;
    currentQuestionNumber: number;
}

export default function MobilePracticeChat({ practiceTestId, currentQuestionNumber }: MobilePracticeChatProps) {
    const { user } = useAuth();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: `Hi! I'm here to help you with this practice test. Feel free to ask for hints, explanations, or clarifications!`,
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to bottom when messages change (only scrolls internal container)
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading || !user) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        const messageText = input;
        setInput('');
        setIsLoading(true);

        // Create ID for streaming response
        const streamingMsgId = `streaming-${Date.now()}`;
        let hasAddedMessage = false;

        try {
            await chatPracticeTestStream(
                {
                    userId: user.id,
                    practiceTestId,
                    questionNumber: currentQuestionNumber,
                    message: messageText,
                },
                // onChunk
                (chunk) => {
                    if (chunk.type === 'messageId' && chunk.data) {
                        console.log('Message ID:', chunk.data);
                    } else if (chunk.type === 'content' && chunk.data) {
                        // Add message on first chunk or append to existing
                        if (!hasAddedMessage) {
                            hasAddedMessage = true;
                            setIsLoading(false);
                            const newMessage: Message = {
                                id: streamingMsgId,
                                role: 'assistant',
                                content: chunk.data,
                                timestamp: new Date(),
                            };
                            setMessages((prev) => [...prev, newMessage]);
                        } else {
                            setMessages((prevMessages) =>
                                prevMessages.map((msg) =>
                                    msg.id === streamingMsgId
                                        ? { ...msg, content: msg.content + chunk.data }
                                        : msg
                                )
                            );
                        }
                    } else if (chunk.type === 'error' && chunk.data) {
                        console.error('Chat error:', chunk.data);
                        setIsLoading(false);
                        if (!hasAddedMessage) {
                            hasAddedMessage = true;
                            const errorMessage: Message = {
                                id: streamingMsgId,
                                role: 'assistant',
                                content: 'Sorry, I encountered an error. Please try again.',
                                timestamp: new Date(),
                            };
                            setMessages((prev) => [...prev, errorMessage]);
                        } else {
                            setMessages((prevMessages) =>
                                prevMessages.map((msg) =>
                                    msg.id === streamingMsgId
                                        ? { ...msg, content: 'Sorry, I encountered an error. Please try again.' }
                                        : msg
                                )
                            );
                        }
                    }
                },
                // onComplete
                () => {
                    setIsLoading(false);
                    inputRef.current?.focus();
                },
                // onError
                (error) => {
                    console.error('Error sending message:', error);
                    setIsLoading(false);
                    if (!hasAddedMessage) {
                        const errorMessage: Message = {
                            id: streamingMsgId,
                            role: 'assistant',
                            content: 'Sorry, I encountered an error. Please try again.',
                            timestamp: new Date(),
                        };
                        setMessages((prev) => [...prev, errorMessage]);
                    } else {
                        setMessages((prevMessages) =>
                            prevMessages.map((msg) =>
                                msg.id === streamingMsgId
                                    ? { ...msg, content: 'Sorry, I encountered an error. Please try again.' }
                                    : msg
                            )
                        );
                    }
                }
            );
        } catch (error) {
            console.error('Error sending message:', error);
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // Custom markdown components
    const markdownComponents: Components = {
        h1: ({ children }) => (
            <h1 className="text-lg font-heading font-bold text-gray-900 dark:text-white mt-4 mb-2">
                {children}
            </h1>
        ),
        h2: ({ children }) => (
            <h2 className="text-base font-heading font-bold text-gray-900 dark:text-white mt-3 mb-2">
                {children}
            </h2>
        ),
        h3: ({ children }) => (
            <h3 className="text-sm font-heading font-semibold text-gray-900 dark:text-white mt-2 mb-1">
                {children}
            </h3>
        ),
        p: ({ children }) => (
            <p className="text-sm text-gray-900 dark:text-gray-100 leading-relaxed mb-2">
                {children}
            </p>
        ),
        ul: ({ children }) => (
            <ul className="list-disc list-outside space-y-1 mb-2 text-gray-900 dark:text-gray-100 pl-5 ml-1 text-sm">
                {children}
            </ul>
        ),
        ol: ({ children }) => (
            <ol className="list-decimal list-outside space-y-1 mb-2 text-gray-900 dark:text-gray-100 pl-5 ml-1 text-sm">
                {children}
            </ol>
        ),
        li: ({ children }) => (
            <li className="text-sm leading-relaxed pl-1">
                {children}
            </li>
        ),
        code: ({ inline, children, ...props }: any) => {
            if (inline) {
                return (
                    <code className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-primary-600 dark:text-primary-400 rounded text-xs font-mono">
                        {children}
                    </code>
                );
            }
            return (
                <div className="my-2 rounded-lg overflow-hidden">
                    <pre className="bg-gray-900 dark:bg-gray-950 p-3 overflow-x-auto">
                        <code className="text-xs font-mono text-gray-100" {...props}>
                            {children}
                        </code>
                    </pre>
                </div>
            );
        },
        pre: ({ children }) => <>{children}</>,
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
        blockquote: ({ children }) => (
            <blockquote className="border-l-3 border-primary-500 pl-3 py-1 my-2 bg-gray-50 dark:bg-gray-800/30 italic text-gray-700 dark:text-gray-300 text-sm">
                {children}
            </blockquote>
        ),
    };

    return (
        <div className="flex flex-col h-full w-full overflow-hidden bg-white dark:bg-gray-950">
            {/* Messages - Takes all available space */}
            <div className="flex-1 h-0 overflow-y-auto overflow-x-hidden p-4 space-y-4">
                {messages.filter(m => m.role === 'user' || m.content.trim()).map((message) => (
                    <div key={message.id}>
                        {message.role === 'user' ? (
                            /* User Message - Bubble Style */
                            <div className="flex gap-3 justify-end">
                                <div className="flex flex-col items-end max-w-[80%]">
                                    <div className="px-4 py-2 rounded-2xl bg-primary-500 text-white">
                                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        {message.timestamp.toLocaleTimeString([], {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            /* AI Message - Document Style */
                            <div className="flex gap-3">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                                    <Bot className="text-gray-700 dark:text-gray-300" size={16} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="prose prose-sm dark:prose-invert max-w-none break-words overflow-hidden">
                                        <ReactMarkdown
                                            components={markdownComponents}
                                            remarkPlugins={[
                                                remarkGfm,
                                                [remarkMath, { singleDollarTextMath: true }]
                                            ]}
                                            rehypePlugins={[rehypeKatex]}
                                        >
                                            {message.content}
                                        </ReactMarkdown>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        {message.timestamp.toLocaleTimeString([], {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                            <Bot className="text-gray-700 dark:text-gray-300" size={16} />
                        </div>
                        <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
                            <p className="text-sm text-gray-700 dark:text-gray-300">Thinking...</p>
                            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input - Fixed at bottom */}
            <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
                <div className="flex gap-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask a question..."
                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                        disabled={isLoading}
                    />
                    <Button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        size="sm"
                        className="px-4"
                    >
                        <Send size={16} />
                    </Button>
                </div>
            </div>
        </div>
    );
}

