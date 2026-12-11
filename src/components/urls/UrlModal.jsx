import { useEffect, useRef } from "react";
import { X } from "lucide-react";

import UrlForm from "../dashboard/UrlForm";

const CreateUrlModal = ({
    isOpen,
    onClose,
    onShorten,
    loading = false,
}) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    const handleShorten = async (originalUrl) => {
        await onShorten(originalUrl);
        onClose();
    };

    return (
        <dialog
            ref={dialogRef}
            aria-label="Create short URL"
            onCancel={(e) => {
                e.preventDefault();

                if (!loading) onClose();
            }}
            className="fixed inset-0 m-auto w-[calc(100%-2rem)]
            max-w-xl rounded-2xl bg-white p-0
            shadow-xl backdrop:bg-slate-900/40"
        >
            <div className="relative p-2">

                <button
                    onClick={onClose}
                    disabled={loading}
                    aria-label="Close modal"
                    className="absolute right-5 top-5 z-10
                    rounded-lg p-2 text-slate-400
                    hover:bg-slate-100"
                >
                    <X size={20} />
                </button>

                {isOpen && (
                    <UrlForm
                        onShorten={handleShorten}
                        loading={loading}
                    />
                )}

            </div>
        </dialog>
    );
};

export default CreateUrlModal;