import api from "./axios";

// get all urls
export const getAllUrls = async () => {
    const res = await api.get("/api/url/all")

    return res.data.data;
}

// create short URL
export const shortenUrl = async (originalUrl) => {
    const res = await api.post("/api/url/shorten", {
        originalUrl
    })
    return res.data;
}

// delete url
export const deleteUrl = async (id) => {
    const res = await api.delete(`/api/url/${id}`)
    return res.data;
}

// update status 
export const updateStatus = async (id) => {
    const res = await api.patch(`/api/url/${id}/status`)
    return res.data;
}