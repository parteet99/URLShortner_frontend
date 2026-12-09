import { useState } from "react";
import { Link } from "react-router-dom";
import UrlForm from "../components/dashboard/UrlForm";
import { shortenUrl } from "../api/urlApi";

export default function Guest({session,setSession}) {
    const [result,setResult] = useState("");
    const [busy,setBusy] = useState(false);
    async function shorten(url) {
        setBusy(true);
        try {
            const {data} = await shortenUrl(url);
            setResult(data.shortUrl);
            setSession(prev => ({...prev,remaining:Math.max(0,prev.remaining-1)}));
        } catch (error) {
            if (error.response?.data?.code === "GUEST_LIMIT") setSession({user:null,remaining:0});
            throw error;
        } finally { setBusy(false); }
    }
    return <section className="mx-auto max-w-3xl space-y-5">
        <h1 className="text-2xl font-bold">Guest workspace</h1>
        {session.remaining > 0 && <><p>{session.remaining} of 2 guest links available.</p><UrlForm onShorten={shorten} loading={busy}/></>}
        {result && <div role="status" className="rounded-xl border border-slate-200 bg-white p-5">Your short link <a className="break-all text-indigo-600 underline" href={result} target="_blank" rel="noreferrer">{result}</a></div>}
        {!session.remaining && <div className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold">You’ve used both guest links</h2><Link className="text-indigo-600 underline" to="/signup">Sign up to keep your links and create more</Link></div>}
    </section>;
}
