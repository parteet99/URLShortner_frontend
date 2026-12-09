import {
    useState,
    useEffect,
    useCallback,
    useRef,
} from "react";

import toast from "react-hot-toast";

import {
    getOverallAnalytics,
    getOverallDailyClicks,
    getRecentUrls,
    getTopPerformingUrls,
} from "../api/analyticsApi";

import { shortenUrl } from "../api/urlApi";

const useDashboard = () => {
    const [overview, setOverview] = useState(null);
    const [dailyClicks, setDailyClicks] = useState([]);
    const [recentUrls, setRecentUrls] = useState([]);
    const [topUrls, setTopUrls] = useState([]);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [shortening, setShortening] = useState(false);
    const [error, setError] = useState(null);

    const requestId = useRef(0);

    // Fetch all dashboard data
    const fetchDashboard = useCallback(async () => {
        const currentRequest = ++requestId.current;

        try {


            const [
                overallData,
                dailyData,
                recentData,
                topData,
            ] = await Promise.all([
                getOverallAnalytics(),
                getOverallDailyClicks(),
                getRecentUrls(),
                getTopPerformingUrls(),
            ]);

            if (currentRequest !== requestId.current) {
                return;
            }

            setError(null);
            setOverview(overallData);
            setDailyClicks(dailyData ?? []);
            setRecentUrls(recentData ?? []);
            setTopUrls(topData ?? []);

        } catch (error) {
            if (currentRequest !== requestId.current) {
                return;
            }

            console.error(
                "Error fetching dashboard:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to load dashboard data"
            );

        } finally {
            if (currentRequest === requestId.current) {
                setLoading(false);
                setRefreshing(false);
            }
        }
    }, []);

    // Fetch data when dashboard mounts
    useEffect(() => {
        let active = true;
        queueMicrotask(() => { if (active) fetchDashboard(); });
        return () => { active = false; };
    }, [fetchDashboard]);

    // Create shortened URL
    const handleShorten = async (originalUrl) => {
        try {
            setShortening(true);

            const response = await shortenUrl(originalUrl);

            if (!response.success) {
                throw new Error(
                    response.message ||
                    "Failed to shorten URL"
                );
            }

            toast.success(
                response.message ||
                "URL shortened successfully"
            );

            // Refresh dashboard after creating URL
            await fetchDashboard();

            return response.data;

        } finally {
            setShortening(false);
        }
    };

    return {
        overview,
        dailyClicks,
        recentUrls,
        topUrls,
        loading,
        refreshing,
        shortening,
        error,
        handleShorten,
        refreshDashboard: () => {setRefreshing(true); return fetchDashboard();},
    };
};

export default useDashboard;