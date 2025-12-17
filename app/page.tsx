'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Zap, ShieldCheck, Search, ChevronRight, CheckCircle2, Lock, Share2 } from 'lucide-react';

function LandingPageContent() {
  const searchParams = useSearchParams();
  const refCode = searchParams.get('ref');

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ rank: number; referral_code: string } | null>(null);
  const [error, setError] = useState(false);

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setError(false);
    try {
      const res = await fetch('http://localhost:8000/api/v1/waitlist/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          referral_code: refCode // Pass the code from URL if present
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSuccessData(data);
        setEmail('');
      } else {
        setError(true);
      }
    } catch (error) {
      console.error(error);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const shareUrl = successData ? `http://localhost:3000/?ref=${successData.referral_code}` : '';
  const shareText = "I just joined the waitlist for QuickBrief - the AI regulatory assistant for UK Fintechs. Skip the queue by joining here:";

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="absolute top-0 w-full z-20 px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#002147] rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/10">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-[#002147] font-serif text-xl font-bold tracking-tight">QuickBrief</span>
          </div>
          <Link
            href="/dashboard"
            className="text-sm font-medium text-slate-600 hover:text-[#002147] transition-colors border border-slate-200 px-4 py-2 rounded-full hover:bg-slate-50"
          >
            Member Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-white pt-40 pb-20 lg:pt-52 lg:pb-32 overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[50%] -right-[20%] w-[80%] h-[150%] bg-blue-50/50 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute top-[20%] -left-[10%] w-[60%] h-[80%] bg-slate-50/80 rounded-full blur-3xl opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100/50 text-blue-700 text-xs font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Limited Pilot Access Now Open
          </div>

          <h1 className="text-5xl lg:text-7xl font-serif text-[#002147] font-bold leading-tight mb-8">
            Regulatory Intelligence, <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Distilled.</span>
          </h1>

          <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Master the FCA Handbook in 5 minutes a day. AI-powered summaries and impact analysis for UK Fintech leaders. <br className="hidden md:block" />
            <strong className="text-[#002147] font-medium">Built for the City, by the City.</strong>
          </p>

          {/* Waitlist Form */}
          <div className="max-w-md mx-auto">
            {successData ? (
              <div className="bg-green-50 border border-green-200 p-8 rounded-2xl animate-in fade-in zoom-in-95 shadow-sm">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-serif text-[#002147] mb-2 font-bold">Welcome to the inner circle.</h3>
                <div className="my-6 p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
                  <p className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-1">Your Current Position</p>
                  <p className="text-4xl font-serif font-bold text-blue-600">#{successData.rank.toLocaleString()}</p>
                </div>
                <p className="text-slate-600 text-sm mb-6">
                  Use your unique link to skip the queue. Each referral boosts you <b>100 spots</b>.
                </p>

                {/* Share Buttons */}
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      readOnly
                      value={shareUrl}
                      className="flex-1 bg-white border border-slate-300 text-slate-600 text-xs px-3 py-2 rounded bg-slate-50"
                      onClick={(e) => e.currentTarget.select()}
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(shareUrl)}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-2 rounded text-xs font-medium transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="flex gap-2 justify-center pt-2">
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#0077b5] hover:bg-[#006396] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      <Share2 className="w-4 h-4" /> LinkedIn
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleJoinWaitlist} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                <div className="relative flex gap-2 p-2 bg-white border border-slate-200 rounded-lg shadow-xl">
                  <input
                    suppressHydrationWarning
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-transparent border-none text-slate-900 placeholder:text-slate-400 focus:ring-0 px-4 py-2 outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                  <button
                    suppressHydrationWarning
                    type="submit"
                    disabled={isLoading}
                    className="bg-[#002147] hover:bg-blue-900 text-white px-6 py-2.5 rounded-md font-medium transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2"
                  >
                    {isLoading ? 'Joining...' : 'Request Access'}
                    {!isLoading && <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>
                <p className="mt-4 text-xs text-slate-500 flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" /> Bank-grade encryption. No spam.
                </p>
                {error && <p className="mt-2 text-xs text-red-500 font-medium">Something went wrong. Please try again.</p>}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <div className="border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">Trusted by pioneers at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale">
            {/* Mock Logos */}
            <span className="text-xl font-bold font-serif text-slate-800">Fintech Insider</span>
            <span className="text-xl font-black text-slate-800 tracking-tighter">ComplianceWeek</span>
            <span className="text-xl font-bold italic text-slate-800">CityAM</span>
            <span className="text-xl font-semibold text-slate-800">TechCrunch</span>
          </div>
        </div>
      </div>

      {/* Three Pillars */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-3">Noise Cancellation</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                We filter the thousands of FCA alerts so you only see what affects your licence.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-3">Audit-Ready</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Every summary includes paragraph-level citations and branded PDF exports for your internal records.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-3">Instant Clarity</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Ask our AI assistant how any change affects your specific permissions (CASS, SYSC, or COBS).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © 2025 QuickBrief Ltd. Registered in England and Wales.
          </p>
          <div className="flex gap-6 text-sm font-medium text-slate-600">
            <Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-600">Terms of Service</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function LandingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <LandingPageContent />
    </Suspense>
  );
}
