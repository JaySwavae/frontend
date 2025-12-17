'use client';

import { useEffect, useState, useMemo } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import parse, { DOMNode, Element, Text, HTMLReactParserOptions } from 'html-react-parser';

interface GlossaryTerm {
    term: string;
    full_name: string;
    definition: string;
}

// Global cache to prevent re-fetching
let glossaryCache: GlossaryTerm[] | null = null;

interface GlossaryWrapperProps {
    content: string;
}

export default function GlossaryWrapper({ content }: GlossaryWrapperProps) {
    const [terms, setTerms] = useState<GlossaryTerm[]>(glossaryCache || []);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        if (!glossaryCache) {
            fetch('http://localhost:8000/api/v1/glossary/')
                .then((res) => res.json())
                .then((data) => {
                    glossaryCache = data;
                    setTerms(data);
                })
                .catch((err) => console.error("Failed to fetch glossary", err));
        }
    }, []);

    // Create regex pattern from terms
    const regexPattern = useMemo(() => {
        if (terms.length === 0) return null;
        // Escape special characters in terms to avoid regex errors
        const escapedTerms = terms.map(g => g.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        // Join with OR (|) and ensure word boundaries (\b)
        const pattern = escapedTerms.join('|');
        return new RegExp(`\\b(${pattern})\\b`, 'g');
    }, [terms]);

    // Options for HTML Parser
    const options: HTMLReactParserOptions = {
        replace: (domNode) => {
            // Only process text nodes to avoid breaking HTML structure (IDs, classes)
            if (domNode instanceof Text && domNode.data && regexPattern) {
                const parts = domNode.data.split(regexPattern);

                // If we found a match (split will have > 1 part)
                if (parts.length > 1) {
                    return (
                        <>
                            {parts.map((part, index) => {
                                // Find the term that matches this part (exact match)
                                const term = terms.find(g => g.term === part);

                                if (term) {
                                    return (
                                        <Tooltip.Provider key={index} delayDuration={200}>
                                            <Tooltip.Root>
                                                <Tooltip.Trigger asChild>
                                                    <span className="cursor-help decoration-dotted underline decoration-slate-400 underline-offset-2 hover:text-blue-600 hover:decoration-blue-400 transition-all">
                                                        {part}
                                                    </span>
                                                </Tooltip.Trigger>
                                                <Tooltip.Portal>
                                                    <Tooltip.Content
                                                        className="z-50 max-w-xs rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-xl animate-in fade-in zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95"
                                                        sideOffset={5}
                                                    >
                                                        <p className="font-semibold mb-1 text-blue-200">{term.full_name}</p>
                                                        <p className="text-slate-300 leading-relaxed">{term.definition}</p>
                                                        <Tooltip.Arrow className="fill-slate-900" />
                                                    </Tooltip.Content>
                                                </Tooltip.Portal>
                                            </Tooltip.Root>
                                        </Tooltip.Provider>
                                    );
                                }
                                return part;
                            })}
                        </>
                    );
                }
            }
            // Return undefined to let parser handle other nodes (Elements) normally
        }
    };

    if (!isClient) {
        // Server or hydration mismatch avoidance: render safe HTML
        return <div dangerouslySetInnerHTML={{ __html: content }} />;
    }

    try {
        return <>{parse(content, options)}</>;
    } catch (e) {
        console.error("Glossary parsing error", e);
        return <div dangerouslySetInnerHTML={{ __html: content }} />;
    }
}
