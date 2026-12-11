import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const Pagination = ({
    currentPage,
    totalItems,
    pageSize,
    onPageChange,
}) => {
    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / pageSize)
    );

    const start = totalItems === 0
        ? 0
        : (currentPage - 1) * pageSize + 1;

    const end = Math.min(
        currentPage * pageSize,
        totalItems
    );

    const firstPage = Math.max(
        1,
        Math.min(currentPage - 2, totalPages - 4)
    );

    const pages = Array.from(
        { length: Math.min(5, totalPages) },
        (_, index) => firstPage + index
    );

    const buttonClass =
        "flex h-9 min-w-9 items-center justify-center " +
        "rounded-lg border border-slate-200 px-2 " +
        "text-sm text-slate-600 hover:bg-slate-100 " +
        "disabled:cursor-not-allowed disabled:opacity-40";

    return (
        <div className="flex flex-wrap items-center
            justify-between gap-4 border-t
            border-slate-200 px-5 py-4">

            <p className="text-sm text-slate-500">
                Showing {start}–{end} of {totalItems} URLs
            </p>

            <div className="flex items-center gap-1.5">

                <button
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className={buttonClass}
                >
                    <ChevronLeft size={17} />
                </button>

                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        aria-current={
                            currentPage === page ? "page" : undefined
                        }
                        className={`h-9 min-w-9 rounded-lg
                        border px-2 text-sm font-medium ${
                            currentPage === page
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    aria-label="Next page"
                    disabled={currentPage >= totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className={buttonClass}
                >
                    <ChevronRight size={17} />
                </button>

            </div>

        </div>
    );
};

export default Pagination;