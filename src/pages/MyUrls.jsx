    import { useState } from "react";
    import { useNavigate } from "react-router-dom";

    import {
        Plus,
        Link2,
        CircleCheck,
        CircleX,
        RefreshCw,
        AlertCircle,
    } from "lucide-react";

    import StatCard from "../components/dashboard/StateCard";
    import UrlTable from "../components/urls/UrlTable";
    import CreateUrlModal from "../components/urls/UrlModal";
    import DeleteUrlModal from "../components/urls/DeleteUrlModal";

    import Loader from "../components/Loader";
    import useUrls from "../hooks/useUrls";

    const MyUrls = () => {
        const navigate = useNavigate();

        const {
            urls,
            loading,
            refreshing,
            shortening,
            deleting,
            updatingId,
            error,
            handleShorten,
            handleDelete,
            // handleToggleStatus,
            refreshUrls,
        } = useUrls();

        // Modal states
        const [isCreateOpen, setIsCreateOpen] = useState(false);
        const [selectedUrl, setSelectedUrl] = useState(null);

        console.log({selectedUrl})

        const isMutating =
            shortening || deleting || updatingId !== null;

        // Statistics
        const totalUrls = urls.length;

        const activeUrls = urls.filter(
            (url) => url.is_active
        ).length;

        const inactiveUrls = totalUrls - activeUrls;

        // Confirm URL deletion
        const onConfirmDelete = async (id) => {
            const success = await handleDelete(id);

            if (success) {
                setSelectedUrl(null);
            }
        };

        // Navigate to individual URL analytics
        const handleAnalytics = (id) => {
            navigate(`/urls/${id}/analytics`);
        };

        // Initial loading
        if (loading) {
            return <Loader message="Loading URLs..." />;
        }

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
                            Create, manage and track all your
                            shortened links.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                        {/* Refresh button */}
                        <button
                            onClick={refreshUrls}
                            disabled={refreshing || isMutating}
                            className="flex h-10 items-center gap-2
                            rounded-lg border border-slate-200
                            bg-white px-4 text-sm font-medium
                            text-slate-600 hover:bg-slate-50
                            disabled:cursor-not-allowed
                            disabled:opacity-50"
                        >
                            <RefreshCw
                                size={16}
                                className={
                                    refreshing ? "animate-spin" : ""
                                }
                            />

                            {refreshing ? "Refreshing..." : "Refresh"}
                        </button>

                        {/* Create URL button */}
                        <button
                            onClick={() => setIsCreateOpen(true)}
                            // disabled={isMutating || refreshing}
                            className="flex h-10 items-center gap-2
                            rounded-lg bg-indigo-600 px-4 text-sm
                            font-medium text-white
                            hover:bg-indigo-700
                            disabled:opacity-50"
                        >
                            <Plus size={18} />
                            Create URL
                        </button>

                    </div>

                </div>

                {/* Error state */}
                {error && (
                    <div className="flex flex-wrap items-center
                        gap-3 rounded-xl border border-red-200
                        bg-red-50 p-4">

                        <AlertCircle
                            size={20}
                            className="shrink-0 text-red-600"
                        />

                        <p className="flex-1 text-sm text-red-700">
                            {error}
                        </p>

                        <button
                            onClick={refreshUrls}
                            disabled={refreshing || isMutating}
                            className="text-sm font-semibold
                            text-red-700 hover:underline
                            disabled:opacity-50"
                        >
                            Try again
                        </button>

                    </div>
                )}

                {/* Statistics */}
                {(!error || urls.length > 0) && (
                    <div className="grid grid-cols-1
                        gap-4 sm:grid-cols-3">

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
                )}

                {/* URL management table */}
                {(!error || urls.length > 0) && (
                    <div className="min-w-0 overflow-hidden
                        rounded-xl border border-slate-200 bg-white">

                        {/* Table heading */}
                        <div className="flex items-center
                            justify-between gap-3 p-5">

                            <div>
                                <h2 className="text-base font-semibold
                                    text-slate-900">
                                    All URLs
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Manage your shortened links.
                                </p>
                            </div>

                            <span className="rounded-lg bg-slate-100
                                px-3 py-1.5 text-xs font-medium
                                text-slate-600">
                                {totalUrls} {totalUrls === 1 ? "URL" : "URLs"}
                            </span>

                        </div>

                        <UrlTable
                            urls={urls}
                            onDelete={setSelectedUrl}
                            // onToggleStatus={handleToggleStatus}
                            onAnalytics={handleAnalytics}
                            updatingId={updatingId}
                            disabled={isMutating || refreshing}
                        />

                    </div>
                )}

                {/* Create URL modal */}
                <CreateUrlModal
                    isOpen={isCreateOpen}
                    onClose={() => setIsCreateOpen(false)}
                    onShorten={handleShorten}
                    loading={shortening}
                />

                {/* Delete URL modal */}
                <DeleteUrlModal
                    url={selectedUrl}
                    onClose={() => setSelectedUrl(null)}
                    onConfirm={onConfirmDelete}
                    loading={deleting}
                />

            </div>
        );
    };

    export default MyUrls;