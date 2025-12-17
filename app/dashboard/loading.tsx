import BriefSkeleton from '@/components/BriefSkeleton';

export default function Loading() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            {/* Replicating the layout structure for smoothness */}
            <nav className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex flex-shrink-0 items-center">
                                <span className="text-xl font-bold text-slate-900 dark:text-white">QuickBrief</span>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="py-10">
                <header>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                            Regulatory Briefs
                        </h1>
                    </div>
                </header>
                <main>
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="mt-8 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                            {[...Array(6)].map((_, i) => (
                                <BriefSkeleton key={i} />
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
