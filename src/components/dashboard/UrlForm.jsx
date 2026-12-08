import { useState } from "react";
import { Link2, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

const UrlForm = ({ onShorten, loading = false }) => {
    const [originalUrl, setOriginalUrl] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const url = originalUrl.trim();

        if (!url) {
            toast.error("Please enter a url")
            return;
        }

        try {
            const parsedUrl = new URL(url);
            if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                toast.error("Only HTTP and HTTPS URLs are allowed");
                return;
            }
        } catch (error) {
            toast.error("Please enter a valid url");
            return;
        }

        try {
            await onShorten(url);
            setOriginalUrl("");
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Failed to shorten URL")
        }
    }

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-base font-semibold text-slate-900">
                Shorten a URL
            </h2>

            <p className="mt-1 text-sm text-slate-500">
                Create a short, shareable link in seconds.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-5 flex flex-col gap-3 sm:flex-row"
            >
                <div className="relative min-w-0 flex-1">
                    <Link2
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="url"
                        aria-label="Original URL"
                        value={originalUrl}
                        onChange={(e) => setOriginalUrl(e.target.value)}
                        placeholder="https://example.com/your-long-url"
                        disabled={loading}
                        required
                        className="h-11 w-full rounded-lg border
                        border-slate-300 bg-white pl-10 pr-4 text-sm
                        outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600
                    px-6 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                            />
                            Shortening...
                        </>
                    ) : (
                        "Shorten URL"
                    )}
                </button>

            </form>
        </div>
    )
}

export default UrlForm;