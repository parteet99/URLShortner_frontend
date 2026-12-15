import {
    Copy,
    ExternalLink,
    BarChart3,
    Trash2,
    Power,
    Link2,
} from "lucide-react";

import toast from "react-hot-toast";

const UrlTable = ({
    urls = [],
    onDelete,
    onToggleStatus,
    onAnalytics,
}) => {
    const baseUrl = (
        import.meta.env.VITE_API_URL || "http://localhost:3000"
    ).replace(/\/+$/, "");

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

    const actionClass =
        "rounded-lg p-2 text-slate-500 transition-colors " +
        "hover:bg-indigo-50 hover:text-indigo-600";

    return (
        <div className="w-full overflow-x-auto">

            <table className="w-full min-w-[950px] text-left text-sm">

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
                                className="whitespace-nowrap px-5 py-3
                                text-xs font-semibold text-slate-500"
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                    {urls.map((url) => {
                        const shortUrl =
                            `${baseUrl}/${url.short_code}`;

                        return (
                            <tr
                                key={url.id}
                                className="transition-colors hover:bg-slate-50"
                            >
                                {/* Original URL */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">

                                        <div className="flex h-9 w-9 shrink-0
                                            items-center justify-center
                                            rounded-lg bg-indigo-50
                                            text-indigo-600">
                                            <Link2 size={18} />
                                        </div>

                                        <div className="min-w-0">
                                            <p
                                                title={url.original_url}
                                                className="max-w-52 truncate
                                                font-medium text-slate-700"
                                            >
                                                {url.original_url}
                                            </p>
                                        </div>

                                    </div>
                                </td>

                                {/* Short URL */}
                                <td className="px-5 py-4">
                                    <a
                                        href={url.is_active ? shortUrl : undefined}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-disabled={!url.is_active}
                                        title={url.is_active ? "Open URL" : "URL is inactive"}
                                        className={`whitespace-nowrap font-medium transition-colors ${url.is_active
                                                ? "text-indigo-600 hover:underline cursor-pointer"
                                                : "text-gray-400 cursor-not-allowed"
                                            }`}
                                    >
                                        /{url.short_code}
                                    </a>
                                </td>

                                {/* Clicks */}
                                <td className="px-5 py-4 font-medium text-slate-700">
                                    {Number(url.clicks ?? 0).toLocaleString()}
                                </td>

                                {/* Status */}
                                <td className="px-5 py-4">
                                    <span
                                        className={`inline-flex items-center
                                        gap-1.5 rounded-full px-2.5 py-1
                                        text-xs font-medium ${url.is_active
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

                                {/* Created date */}
                                <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                                    {formatDate(url.created_at)}
                                </td>

                                {/* Actions */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-1">

                                        <button
                                            onClick={() => copyUrl(shortUrl)}
                                            title="Copy URL"
                                            aria-label="Copy URL"
                                            className={actionClass}
                                        >
                                            <Copy size={16} />
                                        </button>

                                        <a
                                            href={url.is_active ? shortUrl : undefined}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title={url.is_active ? "Open URL" : "URL is inactive"}
                                            aria-label={url.is_active ? "Open URL" : "URL is inactive"}
                                            aria-disabled={!url.is_active}
                                            className={`${actionClass} ${!url.is_active
                                                    ? "opacity-40 cursor-not-allowed"
                                                    : "cursor-pointer"
                                                }`}
                                        >
                                            <ExternalLink size={16} />
                                        </a>

                                        <button
                                            onClick={() => onAnalytics(url.id)}
                                            title="View analytics"
                                            aria-label="View analytics"
                                            className={actionClass}
                                        >
                                            <BarChart3 size={16} />
                                        </button>

                                        <button
                                            onClick={() => onToggleStatus(url)}
                                            title={url.is_active
                                                ? "Deactivate URL"
                                                : "Activate URL"}
                                            aria-label={url.is_active
                                                ? "Deactivate URL"
                                                : "Activate URL"}
                                            className={`rounded-lg p-2 ${url.is_active
                                                    ? "text-green-600 hover:bg-green-50"
                                                    : "text-slate-400 hover:bg-slate-100"
                                                }`}
                                        >
                                            <Power size={16} />
                                        </button>

                                        <button
                                            onClick={() => onDelete(url)}
                                            title="Delete URL"
                                            aria-label="Delete URL"
                                            className="rounded-lg p-2
                                            text-slate-400 hover:bg-red-50
                                            hover:text-red-600"
                                        >
                                            <Trash2 size={16} />
                                        </button>

                                    </div>
                                </td>
                            </tr>
                        );
                    })}

                    {/* Empty state */}
                    {urls.length === 0 && (
                        <tr>
                            <td colSpan={6} className="py-16 text-center">

                                <div className="mx-auto mb-4 flex h-14 w-14
                                    items-center justify-center
                                    rounded-full bg-slate-100">
                                    <Link2
                                        size={26}
                                        className="text-slate-400"
                                    />
                                </div>

                                <p className="font-semibold text-slate-700">
                                    No URLs found
                                </p>

                                <p className="mt-1 text-sm text-slate-400">
                                    Create a URL or try changing your filters.
                                </p>

                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
};

export default UrlTable;