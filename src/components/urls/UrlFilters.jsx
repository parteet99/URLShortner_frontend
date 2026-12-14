import { Search, ChevronDown } from "lucide-react";

const UrlFilters = ({
    search,
    setSearch,
    status,
    setStatus,
    sort,
    setSort,
}) => {
    const selectClass =
        "h-10 w-full appearance-none rounded-lg border " +
        "border-slate-200 bg-white pl-3 pr-9 text-sm " +
        "text-slate-600 outline-none focus:border-indigo-500";

    return (
        <div className="flex flex-col gap-3 p-5 sm:flex-row">

            {/* Search */}
            <div className="relative min-w-0 flex-1">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2
                    -translate-y-1/2 text-slate-400"
                />

                <input
                    type="search"
                    aria-label="Search URLs"
                    placeholder="Search URLs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-10 w-full rounded-lg border
                    border-slate-200 pl-10 pr-4 text-sm
                    outline-none placeholder:text-slate-400
                    focus:border-indigo-500
                    focus:ring-2 focus:ring-indigo-100"
                />
            </div>

            {/* Status filter */}
            <div className="relative sm:w-40">
                <select
                    aria-label="Filter by status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className={selectClass}
                >
                    <option value="all">All statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

                <ChevronDown
                    size={16}
                    className="pointer-events-none absolute
                    right-3 top-1/2 -translate-y-1/2
                    text-slate-400"
                />
            </div>

            {/* Sort filter */}
            <div className="relative sm:w-40">
                <select
                    aria-label="Sort URLs"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className={selectClass}
                >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="most-clicked">Most clicked</option>
                    <option value="least-clicked">Least clicked</option>
                </select>

                <ChevronDown
                    size={16}
                    className="pointer-events-none absolute
                    right-3 top-1/2 -translate-y-1/2
                    text-slate-400"
                />
            </div>

        </div>
    );
};

export default UrlFilters;