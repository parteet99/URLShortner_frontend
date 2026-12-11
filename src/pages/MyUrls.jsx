import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
    Plus,
    Link2,
    CircleCheck,
    CircleX,
    RefreshCw,
    AlertCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import StatCard from "../components/dashboard/StateCard";
import UrlFilters from "../components/urls/UrlFilters";
import UrlTable from "../components/urls/UrlTable";
import Pagination from "../components/urls/Pagination";
import CreateUrlModal from "../components/urls/UrlModal";
import DeleteUrlModal from "../components/urls/DeleteUrlModal";

import useUrls from "../hooks/useUrls";

const sampleUrls = [
    {
        id: 1,
        original_url: "https://github.com/example/project",
        short_code: "aB3x9",
        clicks: 842,
        is_active: true,
        created_at: "2026-12-08",
    },
    {
        id: 2,
        original_url: "https://example.com/products",
        short_code: "kL82p",
        clicks: 614,
        is_active: true,
        created_at: "2026-12-07",
    },
    {
        id: 3,
        original_url: "https://example.com/blog",
        short_code: "mN7q2",
        clicks: 386,
        is_active: true,
        created_at: "2026-12-06",
    },
    {
        id: 4,
        original_url: "https://example.com/contact",
        short_code: "xP91d",
        clicks: 215,
        is_active: false,
        created_at: "2026-12-05",
    },
];

const MyUrls = () => {
    const navigate = useNavigate();
    const { deleting, error, handleDelete, handleShorten, loading, refreshUrls, refreshing, shortening, urls } = useUrls();
    // const [urls, setUrls] = useState(sampleUrls);

    // Search and filters
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("newest");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    // Modal states
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [selectedUrl, setSelectedUrl] = useState(null);

    // Statistics
    const totalUrls = urls.length;

    const activeUrls = urls.filter(
        (url) => url.is_active
    ).length;

    const inactiveUrls = totalUrls - activeUrls;

    // Search, filter and sort
    const filteredUrls = useMemo(() => {
        const searchTerm = search.trim().toLowerCase();

        const result = urls.filter((url) => {
            const matchesSearch =
                url.original_url.toLowerCase().includes(searchTerm) ||
                url.short_code.toLowerCase().includes(searchTerm);

            const matchesStatus =
                status === "all" ||
                (status === "active" && url.is_active) ||
                (status === "inactive" && !url.is_active);

            return matchesSearch && matchesStatus;
        });

        result.sort((a, b) => {
            switch (sort) {
                case "oldest":
                    return new Date(a.created_at) -
                        new Date(b.created_at);

                case "most-clicked":
                    return Number(b.clicks) - Number(a.clicks);

                case "least-clicked":
                    return Number(a.clicks) - Number(b.clicks);

                default:
                    return new Date(b.created_at) -
                        new Date(a.created_at);
            }
        });

        return result;

    }, [urls, search, status, sort]);

    // Prevent invalid page after deletion or filtering
    const totalPages = Math.max(
        1,
        Math.ceil(filteredUrls.length / pageSize)
    );

    const safePage = Math.min(currentPage, totalPages);

    const paginatedUrls = filteredUrls.slice(
        (safePage - 1) * pageSize,
        safePage * pageSize
    );

    // Reset pagination when filters change
    const handleSearchChange = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (value) => {
        setStatus(value);
        setCurrentPage(1);
    };

    const handleSortChange = (value) => {
        setSort(value);
        setCurrentPage(1);
    };

    // Temporary status handler
    const handleToggleStatus = (selected) => {
        setUrls((prev) =>
            prev.map((url) =>
                url.id === selected.id
                    ? { ...url, is_active: !url.is_active }
                    : url
            )
        );

        setCurrentPage(safePage);

        toast.success(
            selected.is_active
                ? "Demo URL deactivated"
                : "Demo URL activated"
        );
    };

    // Individual analytics will be integrated later
    const handleAnalytics = (id) => {
        console.log("Selected URL ID:", id);

        toast("URL analytics page is pending", {
            icon: "ℹ️",
        });
    };

    return (
        <div className="w-full min-w-0 space-y-6">

            {/* Page heading */}
            <div className="flex flex-wrap items-center
                justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-bold
                        tracking-tight text-slate-900">
                        My URLs
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Create, manage and track all your shortened links.
                    </p>
                </div>

                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="flex h-10 items-center gap-2
                    rounded-lg bg-indigo-600 px-4 text-sm
                    font-medium text-white transition-colors
                    hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    Create URL
                </button>

            </div>

            {/* Demo notice */}
            <p className="rounded-lg border border-indigo-100
                bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
                Preview mode — changes are temporary and
                are not saved to the database.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <StatCard
                    title="Total URLs"
                    value={totalUrls}
                    icon={Link2}
                    color="indigo"
                />

                <StatCard
                    title="Active URLs"
                    value={activeUrls}
                    icon={CircleCheck}
                    color="green"
                />

                <StatCard
                    title="Inactive URLs"
                    value={inactiveUrls}
                    icon={CircleX}
                    color="orange"
                />

            </div>

            {/* URL management table */}
            <div className="min-w-0 overflow-hidden
                rounded-xl border border-slate-200 bg-white">

                <UrlFilters
                    search={search}
                    setSearch={handleSearchChange}
                    status={status}
                    setStatus={handleStatusChange}
                    sort={sort}
                    setSort={handleSortChange}
                />

                <UrlTable
                    urls={paginatedUrls}
                    onDelete={setSelectedUrl}
                    onToggleStatus={handleToggleStatus}
                    onAnalytics={handleAnalytics}
                />

                {/* <Pagination
                    currentPage={safePage}
                    totalItems={filteredUrls.length}
                    pageSize={pageSize}
                    onPageChange={setCurrentPage}
                /> */}

            </div>

            {/* Create URL modal */}
            <CreateUrlModal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onShorten={handleShorten}
            />

            {/* Delete URL modal */}
            <DeleteUrlModal
                url={selectedUrl}
                onClose={() => setSelectedUrl(null)}
                onConfirm={handleDelete}
            />

        </div>
    );
};

export default MyUrls;