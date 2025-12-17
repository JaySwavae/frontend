'use client';

import { PDFDownloadLink } from '@react-pdf/renderer';
import { FileDown, Loader2 } from 'lucide-react';
import BriefPDFDocument from './BriefPDFDocument';
import { useEffect, useState } from 'react';
import posthog from 'posthog-js';

interface DownloadPdfButtonProps {
    title: string;
    agency: string;
    date: string;
    summaryHtml: string;
    url: string;
}

export default function DownloadPdfButton(props: DownloadPdfButtonProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return (
            <button disabled className="text-slate-400 p-2">
                <FileDown className="w-4 h-4" />
            </button>
        );
    }

    // ...

    return (
        <PDFDownloadLink
            document={<BriefPDFDocument {...props} />}
            fileName={`QuickBrief-${props.agency}-${props.date}.pdf`}
            className="flex items-center text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            onClick={() => {
                posthog.capture('pdf_downloaded', {
                    agency: props.agency,
                    brief_title: props.title
                });
            }}
        >
            {({ loading }) => (
                <span className="flex items-center">
                    {loading ? (
                        <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                    ) : (
                        <FileDown className="w-4 h-4 mr-1.5" />
                    )}
                    Download Report
                </span>
            )}
        </PDFDownloadLink>
    );
}
