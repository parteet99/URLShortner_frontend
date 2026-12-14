import { useEffect, useRef } from "react";
import { Trash2, LoaderCircle } from "lucide-react";

const DeleteUrlModal = ({
    url,
    onClose,
    onConfirm,
    loading = false,
}) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (url && !dialog.open) {
            dialog.showModal();
        } else if (!url && dialog.open) {
            dialog.close();
        }
    }, [url]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="delete-url-title"
            onCancel={(e) => {
                e.preventDefault();

                if (!loading) onClose();
            }}
            className="fixed inset-0 m-auto w-[calc(100%-2rem)]
            max-w-md rounded-2xl bg-white p-6
            shadow-xl backdrop:bg-slate-900/40"
        >
            <div className="mb-4 flex h-12 w-12 items-center
                justify-center rounded-full bg-red-50 text-red-600">
                <Trash2 size={23} />
            </div>

            <h2
                id="delete-url-title"
                className="text-lg font-semibold text-slate-900"
            >
                Delete URL?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Are you sure you want to delete this shortened
                URL? This action cannot be undone.
            </p>

            <div className="mt-4 rounded-lg bg-slate-50 p-3">

                <p className="text-sm font-semibold text-slate-700">
                    /{url?.short_code}
                </p>

                <p className="mt-1 break-all text-xs text-slate-500">
                    {url?.original_url}
                </p>

            </div>

            <div className="mt-6 flex justify-end gap-3">

                <button
                    onClick={onClose}
                    disabled={loading}
                    className="rounded-lg border border-slate-200
                    px-4 py-2.5 text-sm font-medium text-slate-600
                    hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    onClick={() => onConfirm(url.short_code)}
                    disabled={loading || !url}
                    className="flex items-center gap-2 rounded-lg
                    bg-red-600 px-4 py-2.5 text-sm font-medium
                    text-white hover:bg-red-700 disabled:opacity-60"
                >
                    {loading && (
                        <LoaderCircle
                            size={16}
                            className="animate-spin"
                        />
                    )}

                    {loading ? "Deleting..." : "Delete URL"}
                </button>

            </div>
        </dialog>
    );
};

export default DeleteUrlModal;