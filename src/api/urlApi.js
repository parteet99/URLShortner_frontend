import api from "./axios";

export const shortenUrl = async (originalUrl) => {
    const res = await api.post("/api/url/shorten", {
        originalUrl
    })

    return res.data;
}
