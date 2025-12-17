import BriefCard from '@/components/BriefCard';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import SearchHeader from '@/components/SearchHeader';

interface Brief {
    id: number;
    title: string;
    agency: string;
    publication_date: string;
    summary: string;
    source_url: string;
}

async function getBriefs(query: string = ''): Promise<Brief[] | null> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('quickbrief-auth');

    if (!sessionCookie) {
        return null;
    }

    try {
        const url = query
            ? `http://localhost:8000/api/v1/briefs/?search=${encodeURIComponent(query)}`
            : 'http://localhost:8000/api/v1/briefs/';

        const res = await fetch(url, {
            headers: {
                Cookie: `quickbrief-auth=${sessionCookie.value}`
            },
            cache: 'no-store'
        });

        if (res.status === 401 || res.status === 403) {
            return null;
        }

        if (!res.ok) {
            throw new Error('Failed to fetch data');
        }

        return res.json();
    } catch (error) {
        console.error('Fetch error:', error);
        return [];
    }
}

interface DashboardPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
    const resolvedSearchParams = await searchParams;
    const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';

    // Artificial delay to show off the skeleton loading state
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const briefs = await getBriefs(search);

    if (briefs === null) {
        redirect('/login');
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            <nav className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex flex-shrink-0 items-center">
                                <Link href="/" className="text-xl font-bold text-slate-900 dark:text-white">
                                    QuickBrief
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center">
                            {/* User menu placeholder */}
                            <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="py-10">
                <header>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="md:flex md:items-center md:justify-between">
                            <div className="min-w-0 flex-1">
                                <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                                    Regulatory Briefs
                                </h1>
                            </div>
                            <div className="mt-4 flex md:ml-4 md:mt-0">
                                <SearchHeader />
                            </div>
                        </div>
                    </div>
                </header>
                <main>
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="mt-8 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                            {briefs.map((brief) => (
                                <BriefCard
                                    key={brief.id}
                                    id={brief.id}
                                    title={brief.title}
                                    agency={brief.agency}
                                    date={brief.publication_date}
                                    summaryHtml={brief.summary}
                                    url={brief.source_url}
                                />
                            ))}
                            {briefs.length === 0 && (
                                <div className="col-span-full py-12 flex flex-col items-center justify-center text-center">
                                    <div className="rounded-full bg-slate-100 p-4 mb-4 dark:bg-slate-800">
                                        <svg
                                            className="h-8 w-8 text-slate-400"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-medium text-slate-900 dark:text-white">No results found</h3>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        We couldn't find any briefs matching "{search}".
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
