import {
    Link2,
    MousePointerClick,
    CircleCheck,
    CircleX,
} from "lucide-react";

import toast from "react-hot-toast";

import StatCard from "../components/dashboard/StateCard";
import UrlForm from "../components/dashboard/UrlForm";
import ClickChart from "../components/dashboard/ClickChart";
import TopUrls from "../components/dashboard/TopUrls";
import RecentUrls from "../components/dashboard/RecentUrls";

import {
    overviewData,
    dailyClicks,
    recentUrls,
    topUrls,
} from "../data/DashboardData";

const Dashboard = () => {
    const stats = [
        {
            title: "Total URLs",
            value: overviewData.total_urls,
            icon: Link2,
            color: "indigo",
        },
        {
            title: "Total Clicks",
            value: overviewData.total_clicks,
            icon: MousePointerClick,
            color: "blue",
        },
        {
            title: "Active URLs",
            value: overviewData.active_urls,
            icon: CircleCheck,
            color: "green",
        },
        {
            title: "Inactive URLs",
            value: overviewData.inactive_urls,
            icon: CircleX,
            color: "orange",
        },
    ];

    // Temporary handler until API integration
    const handleShorten = async (originalUrl) => {
        console.log("URL to shorten:", originalUrl);

        toast("API integration is pending", {
            icon: "ℹ️",
        });
    };
    return (
        <div className="min-w-0 w-full space-y-6">

            {/* Page heading */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Overview
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage and track your shortened URLs.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {stats.map((stat) => (
                    <StatCard
                        key={stat.title}
                        {...stat}
                    />
                ))}

            </div>

            {/* Shorten URL */}
            <UrlForm
                onShorten={handleShorten}
                loading={false}
            />

            {/* Analytics section */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                <div className="min-w-0 xl:col-span-2">
                    <ClickChart data={dailyClicks} />
                </div>

                <div className="min-w-0 xl:col-span-1">
                    <TopUrls urls={topUrls} />
                </div>

            </div>

            {/* Recent URLs */}
            <RecentUrls urls={recentUrls} />

        </div>
    );
}

export default Dashboard;