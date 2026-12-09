import { useState, useMemo, useEffect } from "react";

import {
    Plus,
    Link2,
    CircleCheck,
    CircleX,
} from "lucide-react";

import toast from "react-hot-toast";

import StatCard from "../components/dashboard/StateCard";
import UrlFilters from "../components/urls/UrlFilters";
import UrlTable from "../components/urls/UrlTable";
import Pagination from "../components/urls/Pagination";
import CreateUrlModal from "../components/urls/CreateUrlModal";
import DeleteUrlModal from "../components/urls/DeleteUrlModal";

import api from "../api/axios";
import { shortenUrl } from "../api/urlApi";
import { getUrlAnalytics } from "../api/analyticsApi";

const MyUrls = () => {
    const [urls,setUrls] = useState([]);
    const [loadState,setLoadState] = useState("loading");
    const [attempt,setAttempt] = useState(0);
    const [creating,setCreating] = useState(false);
    useEffect(() => {
        let active=true;
        api.get("/api/url/all").then(({data}) => {
            if (active) {setUrls(data.data);setLoadState("ready");}
        }).catch(() => { if (active) setLoadState("error"); });
        return () => {active=false;};
    },[attempt]);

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

    async function handleShorten(originalUrl) {
        setCreating(true);
        try {
            const {data} = await shortenUrl(originalUrl);
            setUrls(prev => [data,...prev]);
            setSearch(""); setStatus("all"); setSort("newest"); setCurrentPage(1);
            toast.success("URL created");
        } finally { setCreating(false); }
    }

    async function handleDelete() {
        try {
            await api.delete(`/api/url/${selectedUrl.short_code}`);
            setUrls(prev => prev.filter(url => url.id !== selectedUrl.id));
            setSelectedUrl(null);
            toast.success("URL deleted");
        } catch { toast.error("Could not delete this URL."); }
    }

    async function handleToggleStatus(url) {
        try {
            const {data} = await api.patch(`/api/url/${url.short_code}`,{active:!url.is_active});
            setUrls(prev => prev.map(row => row.id===url.id ? data.data : row));
        } catch { toast.error("Could not update this URL."); }
    }

    async function handleAnalytics(id) {
        try {
            const url = await getUrlAnalytics(id);
            toast(`${url.short_code} ? ${url.clicks} total clicks`);
        } catch { toast.error("Could not load link analytics."); }
    }

    if (loadState==="loading") return <p>Loading your links?</p>;
    if (loadState==="error") return <button onClick={() => {setLoadState("loading");setAttempt(attempt+1);}}>Could not load your links. Try again</button>;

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

                <Pagination
                    currentPage={safePage}
                    totalItems={filteredUrls.length}
                    pageSize={pageSize}
                    onPageChange={setCurrentPage}
                />

            </div>

            {/* Create URL modal */}
            <CreateUrlModal
                isOpen={isCreateOpen}
                loading={creating}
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