'use client';

import { Fragment, useState, useEffect, useRef } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Send, Bot, User, Sparkles } from 'lucide-react';
import parse from 'html-react-parser';

interface ChatSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    briefId: number;
    briefTitle: string;
    onCitationClick?: (id: string) => void;
}

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export default function ChatSidebar({ isOpen, onClose, briefId, briefTitle, onCitationClick }: ChatSidebarProps) {
    const [query, setQuery] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const newMessages: Message[] = [...messages, { role: 'user', content: text }];
        setMessages(newMessages);
        setQuery('');
        setIsLoading(true);

        try {
            const res = await fetch(`http://localhost:8000/api/v1/briefs/${briefId}/chat/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: text }),
            });

            if (!res.ok) throw new Error('Failed to fetch');

            const data = await res.json();

            // Simulate streaming effect
            const responseText = data.response;
            let currentText = '';
            setMessages([...newMessages, { role: 'assistant', content: '' }]);

            const words = responseText.split(' ');
            let i = 0;

            const interval = setInterval(() => {
                if (i < words.length) {
                    currentText += (i === 0 ? '' : ' ') + words[i];
                    setMessages([...newMessages, { role: 'assistant', content: currentText }]);
                    i++;
                } else {
                    clearInterval(interval);
                    setIsLoading(false);
                }
            }, 50); // Speed of typing

        } catch (error) {
            console.error(error);
            setIsLoading(false);
            setMessages([...newMessages, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
        }
    };

    const quickActions = [
        "What are the key deadlines?",
        "How does this affect CASS?",
        "Draft a summary for my CEO."
    ];

    return (
        <Transition.Root show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <div className="fixed inset-0" />

                <div className="fixed inset-0 overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
                            <Transition.Child
                                as={Fragment}
                                enter="transform transition ease-in-out duration-500 sm:duration-700"
                                enterFrom="translate-x-full"
                                enterTo="translate-x-0"
                                leave="transform transition ease-in-out duration-500 sm:duration-700"
                                leaveFrom="translate-x-0"
                                leaveTo="translate-x-full"
                            >
                                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                                    <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl dark:bg-slate-900">
                                        <div className="bg-slate-50 px-4 py-6 sm:px-6 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                                            <div className="flex items-start justify-between">
                                                <Dialog.Title className="text-base font-semibold leading-6 text-slate-900 dark:text-white">
                                                    <span className="flex items-center gap-2">
                                                        <Sparkles className="w-5 h-5 text-blue-600" />
                                                        Regulatory Assistant
                                                    </span>
                                                    <p className="text-xs font-normal text-slate-500 mt-1 dark:text-slate-400 truncate max-w-[280px]">
                                                        Context: {briefTitle}
                                                    </p>
                                                </Dialog.Title>
                                                <div className="ml-3 flex h-7 items-center">
                                                    <button
                                                        type="button"
                                                        className="relative rounded-md bg-transparent text-slate-400 hover:text-slate-500 focus:outline-none"
                                                        onClick={onClose}
                                                    >
                                                        <span className="absolute -inset-2.5" />
                                                        <span className="sr-only">Close panel</span>
                                                        <X className="h-6 w-6" aria-hidden="true" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Chat Area */}
                                        <div className="relative flex-1 px-4 py-6 sm:px-6 overflow-y-auto">
                                            {messages.length === 0 && (
                                                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-75">
                                                    <Bot className="w-12 h-12 text-slate-300" />
                                                    <p className="text-slate-500 text-sm">
                                                        Ask me anything about this regulation.<br />
                                                        I use the brief content + FCA Handbook context.
                                                    </p>
                                                </div>
                                            )}

                                            <div className="space-y-4">
                                                {messages.map((msg, idx) => (
                                                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                                        <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-2`}>
                                                            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-100 dark:bg-blue-900' : 'bg-slate-100 dark:bg-slate-800'}`}>
                                                                {msg.role === 'user' ? <User className="w-4 h-4 text-blue-600" /> : <Bot className="w-4 h-4 text-slate-600 dark:text-slate-300" />}
                                                            </div>
                                                            <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                                                ? 'bg-blue-600 text-white rounded-tr-none'
                                                                : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 rounded-tl-none'
                                                                }`}>
                                                                {msg.role === 'user' ? (
                                                                    msg.content
                                                                ) : (
                                                                    <>
                                                                        {msg.content.split(/(\[cite-\d+\])/g).map((part, i) => {
                                                                            const match = part.match(/\[cite-(\d+)\]/);
                                                                            if (match) {
                                                                                const citationNum = match[1];
                                                                                const targetId = `cite-${briefId}-${citationNum}`;

                                                                                return (
                                                                                    <button
                                                                                        key={i}
                                                                                        onClick={() => onCitationClick?.(targetId)}
                                                                                        suppressHydrationWarning
                                                                                        className="inline-flex items-center justify-center bg-blue-50 text-blue-600 text-[10px] px-1.5 py-0.5 rounded border border-blue-200 ml-1 cursor-pointer hover:bg-blue-100 align-middle transition-colors dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800"
                                                                                    >
                                                                                        reference
                                                                                    </button>
                                                                                );
                                                                            }
                                                                            // Render regular text (with HTML support)
                                                                            return <span key={i}>{parse(part)}</span>;
                                                                        })}
                                                                    </>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                                {isLoading && (
                                                    <div className="flex justify-start">
                                                        <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 rounded-full px-4 py-2">
                                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                                        </div>
                                                    </div>
                                                )}
                                                <div ref={messagesEndRef} />
                                            </div>
                                        </div>

                                        {/* Quick Actions & Input */}
                                        <div className="border-t border-slate-200 px-4 py-4 sm:px-6 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                                            {messages.length === 0 && (
                                                <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                                                    {quickActions.map((action, i) => (
                                                        <button
                                                            key={i}
                                                            onClick={() => handleSend(action)}
                                                            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600 shadow-sm hover:border-blue-400 hover:text-blue-600 transition-colors dark:bg-slate-700 dark:border-slate-600 dark:text-slate-300"
                                                        >
                                                            {action}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    className="block w-full rounded-md border-0 py-2.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-slate-900 dark:ring-slate-700 dark:text-white"
                                                    placeholder="Type your question..."
                                                    value={query}
                                                    onChange={(e) => setQuery(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleSend(query)}
                                                    disabled={isLoading}
                                                    autoFocus
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => handleSend(query)}
                                                    disabled={isLoading || !query.trim()}
                                                    className="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    <Send className="h-5 w-5" />
                                                </button>
                                            </div>
                                            <p className="mt-2 text-center text-[10px] text-slate-400">
                                                AI-generated insight. Always cross-reference with the official FCA Handbook.
                                            </p>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </div>
            </Dialog>
        </Transition.Root>
    );
}
