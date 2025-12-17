
import React from 'react';

export default function Contact() {
    return (
        <div className="min-h-screen bg-white text-slate-800 p-8 pt-24 max-w-4xl mx-auto">
            <h1 className="text-3xl font-serif font-bold text-[#002147] mb-6">Contact Us</h1>
            <div className="prose prose-slate">
                <p>We'd love to hear from you. Whether you have questions about our AI, or need a custom enterprise plan.</p>
                <h3>Email</h3>
                <p>
                    <a href="mailto:dpo@quickbrief.co.uk" className="text-blue-600 hover:underline">dpo@quickbrief.co.uk</a>
                </p>
                <h3>Office</h3>
                <p>QuickBrief Ltd<br />1 Canada Square<br />Canary Wharf, London<br />E14 5AB</p>
            </div>
            <div className="mt-12 pt-8 border-t border-slate-100">
                <a href="/" className="text-blue-600 hover:underline">&larr; Back to Home</a>
            </div>
        </div>
    );
}
