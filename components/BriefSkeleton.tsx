export default function BriefSkeleton() {
    return (
        <article className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="animate-pulse">
                {/* Header Badge & Date */}
                <div className="flex justify-between items-start mb-4">
                    <div className="h-5 bg-slate-200 rounded-full w-24"></div>
                    <div className="h-4 bg-slate-200 rounded w-20"></div>
                </div>

                {/* Title */}
                <div className="h-7 bg-slate-200 rounded w-3/4 mb-4"></div>

                {/* Summary Lines */}
                <div className="space-y-2 mb-6">
                    <div className="h-4 bg-slate-100 rounded w-full"></div>
                    <div className="h-4 bg-slate-100 rounded w-full"></div>
                    <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                    <div className="h-4 bg-slate-100 rounded w-4/6"></div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <div className="h-4 bg-slate-200 rounded w-32"></div>
                    <div className="h-9 bg-slate-200 rounded-lg w-32"></div>
                </div>
            </div>
        </article>
    );
}
