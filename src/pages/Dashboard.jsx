import {
    Link2,
    MousePointerClick,
    CircleCheck,
    CircleX,
    RefreshCw,
    AlertCircle
} from "lucide-react";

import toast from "react-hot-toast";

import StatCard from "../components/dashboard/StateCard";
import UrlForm from "../components/dashboard/UrlForm";
import ClickChart from "../components/dashboard/ClickChart";
import TopUrls from "../components/dashboard/TopUrls";
import RecentUrls from "../components/dashboard/RecentUrls";

import Loader from "../components/Loader";
import useDashboard from "../hooks/useDashboard";


const Dashboard = () => {

    const { overview, dailyClicks, recentUrls, error, handleShorten, loading, refreshDashboard, refreshing, shortening, topUrls } = useDashboard();

    const stats = [
        {
            title: "Total URLs",
            value: overview?.total_urls ?? 0,
            icon: Link2,
            color: "indigo",
        },
        {
            title: "Total Clicks",
            value: overview?.total_clicks ?? 0,
            icon: MousePointerClick,
            color: "blue",
        },
        {
            title: "Active URLs",
            value: overview?.active_urls ?? 0,
            icon: CircleCheck,
            color: "green",
        },
        {
            title: "Inactive URLs",
            value: overview?.inactive_urls ?? 0,
            icon: CircleX,
            color: "orange",
        },
    ];

    if (loading) {
        return <Loader message="Loading dashboard..." />
    }

    return (
        <div className="min-w-0 w-full space-y-6">

            {/* Dashboard heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Overview
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage and track your shortened URLs.
                    </p>
                </div>

                <button
                    onClick={refreshDashboard}
                    disabled={refreshing}
                    className="flex h-10 items-center gap-2
                    rounded-lg border border-slate-200
                    bg-white px-4 text-sm font-medium
                    text-slate-600 transition-colors
                    hover:bg-slate-100 disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={
                            refreshing ? "animate-spin" : ""
                        }
                    />

                    {refreshing ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {/* error message */}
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
                        onClick={refreshDashboard}
                        disabled={refreshing}
                        className="text-sm font-semibold
                        text-red-700 hover:underline
                        disabled:opacity-50"
                    >
                        Try again
                    </button>

                </div>
            )}

            {/* Statistics */}
            {overview && (
                <div className="grid grid-cols-1 gap-4
                    sm:grid-cols-2 xl:grid-cols-4">

                    {stats.map((stat) => (
                        <StatCard
                            key={stat.title}
                            {...stat}
                        />
                    ))}

                </div>
            )}

            {/* Shorten URL */}
            <UrlForm
                onShorten={handleShorten}
                loading={shortening}
            />

            {/* Analytics section */}
            {overview && (
                <>
                    <div className="grid grid-cols-1
                        gap-6 xl:grid-cols-3">

                        <div className="min-w-0 xl:col-span-2">
                            <ClickChart data={dailyClicks} />
                        </div>

                        <div className="min-w-0 xl:col-span-1">
                            <TopUrls urls={topUrls} />
                        </div>

                    </div>

                    {/* Recent URLs */}
                    <RecentUrls urls={recentUrls} />
                </>
            )}

        </div>
    );
}

export default Dashboard;