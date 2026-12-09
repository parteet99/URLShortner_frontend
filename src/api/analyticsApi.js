import api from "./axios";

// Get overall analytics
export const getOverallAnalytics = async () => {
    const res = await api.get("/api/analytics/overview");

    return res.data.data;
};

// Get top performing URLs
export const getTopPerformingUrls = async () => {
    const res = await api.get("/api/analytics/top");

    return res.data.data;
};

// Get recently created URLs
export const getRecentUrls = async () => {
    const res = await api.get("/api/analytics/recent");

    return res.data.data;
};

// Get daily clicks for a specific URL
export const getOverallDailyClicks = async () => {
    const res = await api.get(
        `/api/analytics/daily-clicks`
    );

    return res.data.data;
};

// Get analytics for a specific URL
export const getUrlAnalytics = async (id) => {
    const res = await api.get(
        `/api/analytics/${id}`
    );

    return res.data.data;
};