
import React from 'react';
import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import Link from 'next/link';

export default async function TermsOfService() {
    const filePath = path.join(process.cwd(), 'content', 'legal', 'terms-of-service.md');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const innerHtml = await marked.parse(fileContent);

    return (
        <div className="min-h-screen bg-white text-slate-800 p-8 pt-24 max-w-4xl mx-auto">
            <div className="mb-8">
                <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm font-medium">&larr; Back to Home</Link>
            </div>
            <article className="prose prose-slate prose-headings:font-serif prose-headings:text-[#002147] prose-a:text-blue-600 max-w-none">
                <div dangerouslySetInnerHTML={{ __html: innerHtml }} />
            </article>
        </div>
    );
}
