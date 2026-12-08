import { TrendingUp } from "lucide-react";

const TopUrls = ({ urls = [] }) => {
    const sortedUrls = [...urls]
        .sort((a, b) => Number(b.clicks) - Number(a.clicks))
        .slice(0, 5);

    const maxClicks = Math.max(
        1,
        ...sortedUrls.map((url) => Number(url.clicks) || 0)
    );

    return (
        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">

            <div className="flex items-center justify-between gap-2">

                <h2 className="text-base font-semibold text-slate-900">
                    Top Performing URLs
                </h2>

                <TrendingUp
                    size={19}
                    className="shrink-0 text-indigo-600"
                />

            </div>

            <p className="mt-1 text-sm text-slate-500">
                Your most visited shortened links.
            </p>

            <div className="mt-6 space-y-5">

                {sortedUrls.length === 0 && (
                    <p className="py-10 text-center text-sm text-slate-400">
                        No URLs available
                    </p>
                )}

                {sortedUrls.map((url, index) => (
                    <div key={url.id}>

                        <div className="mb-2 flex items-center gap-3">

                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-600">
                                {index + 1}
                            </div>

                            <div className="min-w-0 flex-1">

                                <p className="truncate text-sm font-medium text-slate-700">
                                    /{url.short_code}
                                </p>

                                <p
                                    title={url.original_url}
                                    className="truncate text-xs text-slate-400"
                                >
                                    {url.original_url}
                                </p>

                            </div>

                            <span className="shrink-0 text-xs font-medium text-slate-600">
                                {Number(url.clicks).toLocaleString()} clicks
                            </span>

                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-indigo-50">

                            <div
                                className="h-full rounded-full bg-indigo-500"
                                style={{
                                    width: `${(Number(url.clicks) / maxClicks) * 100}%`,
                                }}
                            />

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
};

export default TopUrls;