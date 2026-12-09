import {
    Copy,
    ExternalLink,
    ArrowRight,
    Link2,
} from "lucide-react";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const RecentUrls = ({ urls = [] }) => {

    const baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "");

    const copyUrl = async (shortUrl) => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            toast.success("Short URL copied");
        } catch {
            toast.error("Failed to copy URL");
        }
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">

            {/* Table heading */}
            <div className="flex items-center justify-between gap-3 p-5">

                <div>
                    <h2 className="text-base font-semibold text-slate-900">
                        Recent URLs
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Your recently created short links.
                    </p>
                </div>

                <Link
                    to="/urls"
                    className="flex shrink-0 items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                    View all
                    <ArrowRight size={16} />
                </Link>

            </div>

            {/* Table */}
            <div className="overflow-x-auto">

                <table className="w-full min-w-[850px] text-left text-sm">

                    <thead className="border-y border-slate-200 bg-slate-50">

                        <tr>
                            {[
                                "Original URL",
                                "Short URL",
                                "Clicks",
                                "Status",
                                "Created At",
                                "Actions",
                            ].map((heading) => (
                                <th
                                    key={heading}
                                    className="whitespace-nowrap px-5 py-3 text-xs font-semibold text-slate-500"
                                >
                                    {heading}
                                </th>
                            ))}
                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {urls.slice(0, 5).map((url) => {

                            const shortUrl =
                                `${baseUrl}/${url.short_code}`;

                            return (
                                <tr
                                    key={url.id}
                                    className="transition-colors hover:bg-slate-50"
                                >

                                    <td className="px-5 py-4">

                                        <div
                                            title={url.original_url}
                                            className="max-w-60 truncate text-slate-700"
                                        >
                                            {url.original_url}
                                        </div>

                                    </td>

                                    <td className="px-5 py-4">

                                        <a
                                            href={shortUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="whitespace-nowrap font-medium text-indigo-600 hover:underline"
                                        >
                                            /{url.short_code}
                                        </a>

                                    </td>

                                    <td className="px-5 py-4 font-medium text-slate-700">
                                        {Number(url.clicks).toLocaleString()}
                                    </td>

                                    <td className="px-5 py-4">

                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${url.is_active
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-slate-100 text-slate-600"
                                                }`}
                                        >
                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${url.is_active
                                                        ? "bg-green-500"
                                                        : "bg-slate-400"
                                                    }`}
                                            />

                                            {url.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>

                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                                        {formatDate(url.created_at)}
                                    </td>

                                    <td className="px-5 py-4">

                                        <div className="flex items-center gap-1">

                                            <button
                                                onClick={() => copyUrl(shortUrl)}
                                                title="Copy short URL"
                                                aria-label="Copy short URL"
                                                className="rounded-md p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                            >
                                                <Copy size={16} />
                                            </button>

                                            <a
                                                href={shortUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title="Open URL"
                                                aria-label="Open URL"
                                                className="rounded-md p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                            >
                                                <ExternalLink size={16} />
                                            </a>

                                        </div>

                                    </td>

                                </tr>
                            );
                        })}

                        {urls.length === 0 && (
                            <tr>
                                <td colSpan={6} className="py-12 text-center">

                                    <Link2
                                        size={30}
                                        className="mx-auto mb-3 text-slate-300"
                                    />

                                    <p className="font-medium text-slate-600">
                                        No URLs created yet
                                    </p>

                                    <p className="mt-1 text-xs text-slate-400">
                                        Shorten your first URL to get started.
                                    </p>

                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default RecentUrls;