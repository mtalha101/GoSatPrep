import { Bot, Send, X } from 'lucide-react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import Button from './ui/Button';
import Input from './ui/Input';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface AIHelperProps {
    currentQuestion: string;
    currentOptions?: string[];
    isPractice?: boolean;
    explanation?: string;
}

export default function AIHelper({ currentQuestion: _currentQuestion, currentOptions: _currentOptions, isPractice: _isPractice, explanation: _explanation }: AIHelperProps) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        setTimeout(() => {
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `I understand you're asking about "${input}". Here's how to approach this question:

**Step 1:** Read the question carefully and identify what's being asked.

**Step 2:** Consider the given information and what you need to find.

**Step 3:** Apply the relevant concepts to solve the problem.

This is a mock response. In production, this would use AI to provide personalized hints and explanations for the current question.`,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiMessage]);
            setLoading(false);
        }, 1500);
    };

    const suggestedPrompts = [
        'Give me a hint',
        'Explain the concept',
        'What should I look for?',
        'Break down the problem',
    ];

    return (
        <>
            {/* Mobile - Bottom Tab */}
            <div className="md:hidden">
                {!isMobileOpen ? (
                    <button
                        onClick={() => setIsMobileOpen(true)}
                        className="fixed bottom-0 left-0 right-0 flex items-center justify-center gap-2 p-4 bg-primary-500 hover:bg-primary-600 text-white transition-colors z-40"
                    >
                        <Bot size={20} />
                        <span className="font-medium">AI Helper</span>
                    </button>
                ) : (
                    <div className="fixed inset-0 z-40 bg-white dark:bg-gray-950 flex flex-col">
                        {/* Mobile Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
                            <div className="flex items-center gap-2">
                                <Bot className="text-primary-600 dark:text-primary-400" size={20} />
                                <span className="font-semibold text-gray-900 dark:text-white">AI Helper</span>
                            </div>
                            <button
                                onClick={() => setIsMobileOpen(false)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                            >
                                <X size={20} className="text-gray-600 dark:text-gray-400" />
                            </button>
                        </div>

                        {/* Mobile Chat Content */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.length === 0 ? (
                                <div className="space-y-2">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Ask for hints, explanations, or clarifications about the current question.
                                    </p>
                                    <div className="flex flex-col gap-2">
                                        {suggestedPrompts.map((prompt, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setInput(prompt)}
                                                className="text-left p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm text-gray-700 dark:text-gray-300"
                                            >
                                                {prompt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[80%] rounded-lg px-3 py-2 ${message.role === 'user'
                                                ? 'bg-primary-500 text-white'
                                                : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                                                }`}
                                        >
                                            {message.role === 'assistant' && (
                                                <div className="flex items-center gap-1 mb-1">
                                                    <Bot size={12} className="text-primary-600 dark:text-primary-400" />
                                                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">
                                                        AI Helper
                                                    </span>
                                                </div>
                                            )}
                                            <p className="text-sm whitespace-pre-wrap">
                                                <ReactMarkdown>{message.content}</ReactMarkdown>
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}

                            {loading && (
                                <div className="flex justify-start">
                                    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-1">
                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100" />
                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
                                            </div>
                                            <span className="text-xs text-gray-600 dark:text-gray-400">Thinking...</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Input */}
                        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                            <div className="flex gap-2">
                                <Input
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask for help..."
                                    className="flex-1"
                                />
                                <Button onClick={handleSend} disabled={!input.trim() || loading} size="sm">
                                    <Send size={16} />
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Desktop - Always Open Sidebar */}
            <aside className="hidden md:flex flex-col w-96 flex-shrink-0 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 h-full">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <Bot className="text-primary-600 dark:text-primary-400" size={20} />
                        <span className="font-semibold text-gray-900 dark:text-white">AI Helper</span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 ? (
                        <div className="space-y-2">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Ask for hints, explanations, or clarifications about the current question.
                            </p>
                            <div className="flex flex-col gap-2">
                                {suggestedPrompts.map((prompt, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setInput(prompt)}
                                        className="text-left p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm text-gray-700 dark:text-gray-300"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-lg px-3 py-2 ${message.role === 'user'
                                        ? 'bg-primary-500 text-white'
                                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                                        }`}
                                >
                                    {message.role === 'assistant' && (
                                        <div className="flex items-center gap-1 mb-1">
                                            <Bot size={12} className="text-primary-600 dark:text-primary-400" />
                                            <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">
                                                AI Helper
                                            </span>
                                        </div>
                                    )}
                                    <p className="text-sm whitespace-pre-wrap">
                                        <ReactMarkdown>{message.content}</ReactMarkdown>
                                    </p>
                                </div>
                            </div>
                        ))
                    )}

                    {loading && (
                        <div className="flex justify-start">
                            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex gap-1">
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100" />
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
                                    </div>
                                    <span className="text-xs text-gray-600 dark:text-gray-400">Thinking...</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask for help..."
                            className="flex-1"
                        />
                        <Button onClick={handleSend} disabled={!input.trim() || loading} size="sm">
                            <Send size={16} />
                        </Button>
                    </div>
                </div>
            </aside>
        </>
    );
}

