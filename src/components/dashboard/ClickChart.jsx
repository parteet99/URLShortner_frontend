import { useId } from "react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const ClickChart = ({ data = [] }) => {
    const gradientId = useId();

    // Format backend data for the chart
    const chartData = data.map((item) => ({
        date: new Date(item.click_date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            timeZone: "Asia/Kolkata",
        }),
        clicks: Number(item.total_clicks ?? 0),
    }));

    return (
        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">

                <div>
                    <h2 className="text-base font-semibold text-slate-900">
                        Click Analytics
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Track your daily link activity.
                    </p>
                </div>

                <span className="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-500">
                    Last 7 days
                </span>

            </div>

            <div className="h-64 w-full min-w-0">

                {chartData.length === 0 ? (
                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                        No click data available
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">

                        <AreaChart
                            data={chartData}
                            margin={{
                                top: 15,
                                right: 15,
                                left: -15,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient
                                    id={gradientId}
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#6366f1"
                                        stopOpacity={0.2}
                                    />

                                    <stop
                                        offset="95%"
                                        stopColor="#6366f1"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="var(--color-slate-200)"
                            />

                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fontSize: 12,
                                    fill: "var(--color-slate-500)",
                                }}
                                tickMargin={10}
                                padding={{
                                    left: 10,
                                    right: 10,
                                }}
                            />

                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                allowDecimals={false}
                                domain={[0, "auto"]}
                                tick={{
                                    fontSize: 12,
                                    fill: "var(--color-slate-500)",
                                }}
                            />

                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "var(--color-white)",
                                    borderRadius: "10px",
                                    border: "1px solid #e2e8f0",
                                    fontSize: "13px",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="clicks"
                                name="Clicks"
                                stroke="#6366f1"
                                strokeWidth={2.5}
                                fill={`url(#${gradientId})`}
                                dot={{
                                    r: 4,
                                    fill: "#6366f1",
                                    stroke: "#ffffff",
                                    strokeWidth: 2,
                                }}
                                activeDot={{
                                    r: 6,
                                    fill: "#4f46e5",
                                    stroke: "#ffffff",
                                    strokeWidth: 2,
                                }}
                            />

                        </AreaChart>

                    </ResponsiveContainer>
                )}

            </div>

        </div>
    );
};

export default ClickChart;