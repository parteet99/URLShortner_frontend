export const overviewData = {
    total_urls: 128,
    total_clicks: 2846,
    active_urls: 112,
    inactive_urls: 16,
};

export const dailyClicks = [
    { date: "Mon", clicks: 120 },
    { date: "Tue", clicks: 185 },
    { date: "Wed", clicks: 140 },
    { date: "Thu", clicks: 260 },
    { date: "Fri", clicks: 210 },
    { date: "Sat", clicks: 320 },
    { date: "Sun", clicks: 290 },
];

export const recentUrls = [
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

export const topUrls = [...recentUrls]
    .sort((a, b) => b.clicks - a.clicks);