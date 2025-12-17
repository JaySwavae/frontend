'use client';

import { Calendar, ExternalLink, ShieldCheck, Sparkles, MessageSquare } from 'lucide-react';
import DownloadPdfButton from './DownloadPdfButton';
import ImpactModal from './ImpactModal';
import GlossaryWrapper from './GlossaryWrapper';
import ChatSidebar from './ChatSidebar';
import { useState } from 'react';
import posthog from 'posthog-js';

interface BriefProps {
    id: number;
    title: string;
    agency: string;
    date: string;
    summaryHtml: string;
    url: string;
}

export default function BriefCard({ id, title, agency, date, summaryHtml, url }: BriefProps) {
    let [isOpen, setIsOpen] = useState(false);
    let [isChatOpen, setIsChatOpen] = useState(false);
    let [isLoading, setIsLoading] = useState(false);
    let [impactData, setImpactData] = useState(null);
    let [isExpanded, setIsExpanded] = useState(false);

    async function openImpactModal() {
        // Track Event
        posthog.capture('impact_analyzed', {
            agency: agency,
            brief_title: title
        });

        setIsOpen(true);
        if (!impactData) {
            setIsLoading(true);
            try {
                // Fetch from backend
                const res = await fetch(`http://localhost:8000/api/v1/briefs/${id}/impact/`);
                if (res.ok) {
                    const data = await res.json();
                    setImpactData(data);
                }
            } catch (e) {
                console.error("Failed to fetch impact", e);
            } finally {
                // Artificial delay to show off the premium loader
                setTimeout(() => setIsLoading(false), 800);
            }
        }
    }

    const handleCitationClick = (citationId: string) => {
        // 1. Expand the card so the element exists in layout/is not hidden
        setIsExpanded(true);

        // 2. Wait for React render, then scroll
        setTimeout(() => {
            const el = document.getElementById(citationId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('bg-yellow-100', 'transition-colors', 'duration-1000');
                setTimeout(() => el.classList.remove('bg-yellow-100'), 2000);
            } else {
                console.warn("Could not find citation element:", citationId);
            }
        }, 100);
    };

    return (
        <>
            <article className="group relative bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                {/* 1. Header with Agency Badge */}
                <div className="flex justify-between items-start mb-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        <ShieldCheck className="w-3 h-3 mr-1" />
                        {agency}
                    </span>
                    <time className="text-xs text-slate-500 flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(date).toLocaleDateString('en-GB')}
                    </time>
                </div>

                {/* 2. Headline */}
                <h3 className="text-xl font-bold text-slate-900 leading-tight mb-3 group-hover:text-blue-600 transition-colors">
                    {title}
                </h3>

                {/* 3. AI Summary (Safe HTML Rendering with Glossary Tooltips) */}
                <div onClick={() => setIsExpanded(!isExpanded)} className={`prose prose-sm prose-slate max-w-none text-slate-600 mb-2 cursor-pointer ${isExpanded ? '' : 'line-clamp-4'}`}>
                    <GlossaryWrapper content={summaryHtml.replace(/id="cite-/g, `id="cite-${id}-`)} />
                </div>
                {/* Visual cue for expansion */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-xs font-medium text-slate-400 hover:text-blue-600 mb-6 focus:outline-none"
                >
                    {isExpanded ? 'Show less' : 'Read more...'}
                </button>

                {/* 4. Action Bar */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex space-x-4">
                        <a
                            href={url}
                            target="_blank"
                            className="text-sm font-semibold text-slate-700 hover:text-blue-600 inline-flex items-center"
                            onClick={() => {
                                posthog.capture('brief_viewed', {
                                    agency: agency,
                                    brief_title: title,
                                    url: url
                                });
                            }}
                        >
                            Source <ExternalLink className="w-4 h-4 ml-1.5" />
                        </a>
                        {/* @ts-ignore */}
                        <DownloadPdfButton
                            title={title}
                            agency={agency}
                            date={date}
                            summaryHtml={summaryHtml}
                            url={url}
                        />
                    </div>
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setIsChatOpen(true)}
                            suppressHydrationWarning
                            className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 hover:text-blue-600 transition-colors inline-flex items-center"
                        >
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Ask AI
                        </button>
                        <button
                            onClick={openImpactModal}
                            suppressHydrationWarning
                            className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors inline-flex items-center"
                        >
                            <Sparkles className="w-4 h-4 mr-2 text-yellow-500" />
                            Analyse Impact
                        </button>
                    </div>
                </div>
            </article>

            <ImpactModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                isLoading={isLoading}
                data={impactData}
                title={title}
            />

            <ChatSidebar
                isOpen={isChatOpen}
                onClose={() => setIsChatOpen(false)}
                briefId={id}
                briefTitle={title}
                onCitationClick={handleCitationClick}
            />
        </>
    );
}
