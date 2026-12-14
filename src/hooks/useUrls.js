import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import { deleteUrl, getAllUrls, shortenUrl } from "../api/urlApi";

const useUrls = () => {
    const [urls, setUrls] = useState([]);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [shortening, setShortening] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [error, setError] = useState(null);

    const requestId = useRef(0);


    const getErrorMessage = (error, fallback) => {
        return (
            error.response?.data?.message ||
            error.message ||
            fallback
        )
    };

    // fetch URLs list
    const fetchUrls = useCallback(async () => {
        const currentRequest = ++requestId.current;

        try {
            setRefreshing(true);
            setError(null);

            const data = await getAllUrls();
            if (currentRequest !== requestId.current) {
                return;
            }

            if (!Array.isArray(data)) {
                throw new Error("Invalid URLs response");
            }

            setUrls(data);
        } catch (error) {
            if (currentRequest !== requestId.current) {
                return;
            }

            console.error("Error fetching urls", error);

            setError(
                getErrorMessage(error, "Failed to fetch URLs")
            )
        } finally {
            if (currentRequest === requestId.current) {
                setLoading(false);
                setRefreshing(false);
            }
        }
    }, [])

    // fetch URLs on component mount
    useEffect(() => {
        fetchUrls();

        return () => {
            requestId.current++;
        }
    }, [fetchUrls])


    //create shortened URL
    const handleShorten = async (originalUrl) => {
        try {
            setShortening(true);
            const res = await shortenUrl(originalUrl);
            if (!res.success) {
                throw new Error(
                    res.message || "Failed to shorten URL"
                )
            }
            toast.success(
                res.message || "URL shortened successfully"
            )

            await fetchUrls();

            return res.data;
        } finally {
            setShortening(false);
        }
    }

    // delete shortenedUrl
    const handleDelete = async (id) => {
        try {
            setDeleting(true);
            const res = await deleteUrl(id);

            if (!res.success) {
                throw new Error(res.message || "Failed to delete URL")
            }

            toast.success(res.message || "URL deleted successfully.");

            await fetchUrls();

            return true;
        } catch (error) {
            toast.error(getErrorMessage(error, "Failed to delete URL"))
            return false;
        } finally {
            setDeleting(false);
        }
    };

    // Activate or deactivate URL
    const handleToggleStatus = async (url) => {
        try {
            setUpdatingId(url.id);

            const newStatus = !url.is_active;

            const response = await updateUrlStatus(
                url.id,
                newStatus
            );

            if (!response.success) {
                throw new Error(
                    response.message || "Failed to update status"
                );
            }

            toast.success(
                response.message ||
                (newStatus
                    ? "URL activated successfully"
                    : "URL deactivated successfully")
            );

            await fetchUrls();

            return true;

        } catch (error) {
            toast.error(
                getErrorMessage(
                    error,
                    "Failed to update URL status"
                )
            );

            return false;

        } finally {
            setUpdatingId(null);
        }
    };

    return {
        urls,
        loading,
        refreshing,
        shortening,
        deleting,
        error,
        handleShorten,
        handleDelete,
        refreshUrls: fetchUrls
    }
}

export default useUrls;