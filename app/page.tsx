'use client';

import { useChat } from '@ai-sdk/react';
import { useState, useRef, useEffect } from 'react';

export default function Chat() {
    const [input, setInput] = useState('');
    const { messages, sendMessage, isLoading } = useChat() as any;
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="flex flex-col h-screen bg-zinc-50 dark:bg-zinc-950 font-sans">
            {/* Header */}
            <header className="sticky top-0 z-10 flex items-center justify-center px-6 py-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h1 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
                    <span className="text-2xl">🗃️</span> SQL AI Agent
                </h1>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto w-full pb-32">
                <div className="flex flex-col max-w-4xl mx-auto px-4 py-8 space-y-8">
                    {messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-[50vh] text-zinc-500 animate-in fade-in duration-700">
                            <span className="text-5xl mb-6">👋</span>
                            <h2 className="text-2xl font-medium mb-2 text-zinc-700 dark:text-zinc-300">Welcome to SQL Agent</h2>
                            <p className="text-center text-zinc-500 dark:text-zinc-400">Ask me anything about your database schema or run SQL queries.</p>
                        </div>
                    )}

                    {messages.map((message: any) => {
                        const isUser = message.role === 'user';

                        return (
                            <div key={message.id} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex gap-4 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                                    {/* Avatar */}
                                    <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xl mt-1 select-none shadow-sm bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                                        {isUser ? '🧑‍💻' : '🤖'}
                                    </div>

                                    {/* Message Content */}
                                    <div className={`flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'} max-w-full overflow-hidden`}>
                                        <div className={`whitespace-pre-wrap ${isUser ? 'bg-zinc-800 dark:bg-zinc-200 px-5 py-3.5 rounded-2xl rounded-tr-sm text-zinc-100 dark:text-zinc-900 shadow-sm text-base' : 'text-zinc-800 dark:text-zinc-200 mt-1 max-w-full text-base'}`}>
                                            {message.parts?.map((part: any, i: number) => {
                                                switch (part.type) {
                                                    case 'text':
                                                        return <div key={`${message.id}-${i}`} className="leading-relaxed prose dark:prose-invert prose-p:my-1 prose-pre:my-2">{part.text}</div>;

                                                    case 'tool-db': {
                                                        const query = (part.input as any)?.query;
                                                        const rowsCount = (part.output as any)?.rows?.length;

                                                        return (
                                                            <div
                                                                key={`${message.id}-${i}`}
                                                                className="my-4 p-5 bg-white dark:bg-zinc-900 rounded-xl border border-blue-200 dark:border-blue-900/50 w-full overflow-hidden shadow-sm"
                                                            >
                                                                <div className="flex items-center gap-2 font-semibold text-blue-700 dark:text-blue-400 mb-4 pb-2 border-b border-blue-100 dark:border-blue-900/30">
                                                                    <span>🗄️</span> Database Query
                                                                </div>

                                                                {/* SQL QUERY */}
                                                                {query && (
                                                                    <div className="bg-zinc-950 rounded-lg p-4 mb-3 overflow-x-auto border border-zinc-800">
                                                                        <code className="text-[13px] text-blue-300 font-mono whitespace-pre block">{query}</code>
                                                                    </div>
                                                                )}

                                                                {/* RESULT INFO */}
                                                                {part.state === 'output-available' && part.output && (
                                                                    <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/10 p-2.5 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                                                                        <span>✅</span> Returned {rowsCount || 0} rows successfully
                                                                    </div>
                                                                )}
                                                            </div>
                                                        );
                                                    }

                                                    case 'tool-schema':
                                                        return (
                                                            <div
                                                                key={`${message.id}-${i}`}
                                                                className="my-4 p-5 bg-white dark:bg-zinc-900 rounded-xl border border-purple-200 dark:border-purple-900/50 shadow-sm"
                                                            >
                                                                <div className="flex items-center gap-2 font-semibold text-purple-700 dark:text-purple-400 mb-2 pb-2 border-b border-purple-100 dark:border-purple-900/30">
                                                                    <span>📐</span> Schema Tool
                                                                </div>

                                                                {part.state === 'output-available' && (
                                                                    <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium mt-3 bg-emerald-50 dark:bg-emerald-900/10 p-2.5 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                                                                        <span>✅</span> Database schema loaded successfully
                                                                    </div>
                                                                )}
                                                            </div>
                                                        );

                                                    case 'step-start':
                                                        return (
                                                            <div
                                                                key={`${message.id}-${i}`}
                                                                className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 my-5 bg-white dark:bg-zinc-800/80 px-4 py-3 rounded-xl w-fit shadow-sm border border-zinc-200 dark:border-zinc-700"
                                                            >
                                                                <svg className="animate-spin h-4 w-4 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                </svg>
                                                                <span className="font-medium">Processing request...</span>
                                                            </div>
                                                        );

                                                    case 'reasoning':
                                                        return null;

                                                    default:
                                                        return null;
                                                }
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} className="h-4" />
                </div>
            </div>

            {/* Input Area */}
            <div className="fixed bottom-0 w-full bg-gradient-to-t from-zinc-50 via-zinc-50 to-transparent dark:from-zinc-950 dark:via-zinc-950 pb-6 pt-12 z-20">
                <div className="max-w-3xl mx-auto px-4 relative">
                    <form
                        onSubmit={e => {
                            e.preventDefault();
                            if (!input.trim() || isLoading) return;
                            sendMessage({ text: input });
                            setInput('');
                        }}
                        className="relative flex items-center shadow-lg rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 focus-within:ring-2 focus-within:ring-zinc-800 dark:focus-within:ring-zinc-300 transition-all"
                    >
                        <input
                            className="w-full bg-transparent text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 py-4 pl-6 pr-14 focus:outline-none"
                            value={input}
                            placeholder="Message SQL Agent..."
                            onChange={e => setInput(e.currentTarget.value)}
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            className="absolute right-2 p-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white disabled:bg-zinc-100 dark:disabled:bg-zinc-800 disabled:text-zinc-400 dark:disabled:text-zinc-600 text-white dark:text-zinc-900 transition-colors disabled:cursor-not-allowed flex items-center justify-center shadow-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
                            </svg>
                        </button>
                    </form>
                    <div className="text-center mt-3 text-xs text-zinc-500 dark:text-zinc-500">
                        SQL Agent can make mistakes. Consider verifying important information.
                    </div>
                </div>
            </div>
        </div>
    );
}