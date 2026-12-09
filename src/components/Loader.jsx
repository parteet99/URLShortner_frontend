import { LoaderCircle } from "lucide-react";

const Loader = ({
    message = "Loading...",
}) => {
    return (
        <div className="flex min-h-[60vh] flex-col
            items-center justify-center gap-3">

            <LoaderCircle
                size={32}
                className="animate-spin text-indigo-600"
            />

            <p className="text-sm font-medium text-slate-500">
                {message}
            </p>

        </div>
    );
};

export default Loader;