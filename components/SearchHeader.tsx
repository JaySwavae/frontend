'use client';

import { Search } from 'lucide-react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useState, useEffect } from 'react';

export default function SearchHeader() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Initialize with current URL state or empty
    const [query, setQuery] = useState(searchParams.get('search') || '');

    // Debounce logic
    useEffect(() => {
        const timer = setTimeout(() => {
            // Create new URLSearchParams
            const params = new URLSearchParams(searchParams.toString());

            if (query) {
                params.set('search', query);
            } else {
                params.delete('search');
            }

            // Update URL without full reload
            router.replace(`${pathname}?${params.toString()}`);
        }, 300);

        return () => clearTimeout(timer);
    }, [query, router, pathname, searchParams]);

    return (
        <div className="relative w-full max-w-md">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
            </div>
            <input
                type="text"
                suppressHydrationWarning
                className="block w-full rounded-md border-0 bg-white py-2 pl-10 pr-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-slate-800 dark:text-white dark:ring-slate-700"
                placeholder="Search regulations, agencies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
    );
}
