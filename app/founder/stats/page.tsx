
'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Users, TrendingUp, Map as MapIcon, Award } from 'lucide-react';
import UsageChart from '@/components/analytics/UsageChart';

// Dynamically import Leaflet component to avoid SSR window errors
const UkHeatmap = dynamic(() => import('@/components/analytics/UkHeatmap'), {
    ssr: false,
    loading: () => <div className="h-[400px] w-full bg-slate-800 animate-pulse rounded-xl" />
});

export default function FounderStats() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // In production, use a secure fetch with auth headers.
                // For dev demo, we assume the user has session cookies or we allow any for this demo if middleware permits.
                // Since this is a restricted view, we might get 403 if not logged in.
                // For this demo, let's assume we can fetch this publically or use a mocked response if blocked.
                const res = await fetch('http://localhost:8000/api/v1/analytics/stats/');
                if (res.ok) {
                    const json = await res.json();
                    setData(json);
                } else {
                    console.error("Failed to fetch stats");
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div className="min-h-screen bg-[#0f172a] flex items-center justify-center text-white">Loading Command Centre...</div>;
    }

    if (!data) {
        return <div className="min-h-screen bg-[#0f172a] flex items-center justify-center text-white">Error loading data. Access Denied?</div>;
    }

    // Calc totals
    const totalSignups = data.daily_stats.reduce((acc: number, curr: any) => acc + curr.signups, 0);

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-100 p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Executive Command Centre</h1>
                        <p className="text-slate-400">Live analytics for QuickBrief.co.uk</p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-green-900/30 border border-green-800 rounded-full text-green-400 text-xs font-medium">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        System Operational
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-500/10 rounded-lg">
                                <Users className="w-5 h-5 text-blue-400" />
                            </div>
                            <span className="text-slate-400 text-sm font-medium">Total Signups (30d)</span>
                        </div>
                        <p className="text-3xl font-bold text-white">{totalSignups}</p>
                    </div>
                    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-purple-500/10 rounded-lg">
                                <TrendingUp className="w-5 h-5 text-purple-400" />
                            </div>
                            <span className="text-slate-400 text-sm font-medium">Growth Rate</span>
                        </div>
                        <p className="text-3xl font-bold text-white">+12.5% <span className="text-xs text-slate-500 font-normal">vs last week</span></p>
                    </div>
                    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-amber-500/10 rounded-lg">
                                <Award className="w-5 h-5 text-amber-400" />
                            </div>
                            <span className="text-slate-400 text-sm font-medium">Top Referrer</span>
                        </div>
                        <p className="text-3xl font-bold text-white">{data.top_referrers[0]?.num_referrals || 0} <span className="text-xs text-slate-500 font-normal">invites</span></p>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Chart & Map */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Chart */}
                        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                            <h3 className="text-lg font-semibold text-white mb-6">Signup Trajectory</h3>
                            <UsageChart data={data.daily_stats} />
                        </div>

                        {/* Map */}
                        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                                <MapIcon className="w-5 h-5 text-slate-400" />
                                Live UK Heatmap
                            </h3>
                            <UkHeatmap data={data.heatmap_data} />
                        </div>
                    </div>

                    {/* Right Column: Leaderboard */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl h-full">
                            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                                <Award className="w-5 h-5 text-yellow-500" />
                                Top Referrers
                            </h3>
                            <div className="space-y-4">
                                {data.top_referrers.map((user: any, idx: number) => (
                                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg border border-slate-700/50">
                                        <div className="flex items-center gap-3">
                                            <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${idx < 3 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-slate-700 text-slate-400'}`}>
                                                {idx + 1}
                                            </span>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium text-slate-200 truncate w-32">{user.email}</span>
                                                <span className="text-xs text-slate-500">Code: {user.referral_code}</span>
                                            </div>
                                        </div>
                                        <span className="text-sm font-bold text-white">{user.num_referrals}</span>
                                    </div>
                                ))}
                                {data.top_referrers.length === 0 && (
                                    <p className="text-slate-500 text-sm text-center py-4">No referrals yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
