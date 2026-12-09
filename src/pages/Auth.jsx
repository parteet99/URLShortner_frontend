import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Link2 } from "lucide-react";
import api from "../api/axios";

export default function Auth({ signup, setSession }) {
    const navigate = useNavigate();
    const [error,setError] = useState("");
    const [busy,setBusy] = useState(false);
    const action = signup ? "Create account" : "Log in";
    async function submit(event) {
        event.preventDefault();
        const fields = Object.fromEntries(new FormData(event.currentTarget));
        setBusy(true);
        setError("");
        try {
            const {data} = await api.post(signup ? "/api/auth/signup" : "/api/auth/login", fields);
            setSession(data);
            navigate("/urls",{replace:true});
        } catch (err) {
            setError(err.response?.data?.message || "Could not reach the server. Please try again.");
        } finally { setBusy(false); }
    }
    return <section className="mx-auto my-8 max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <Link2 className="mb-5 text-indigo-600" />
        <h1 className="text-2xl font-bold">{signup ? "Create your account" : "Welcome back"}</h1>
        <p className="mt-2 text-sm text-slate-500">{signup ? "Keep your guest links and create more in your workspace." : "Log in to manage your links and see their clicks."}</p>
        <form className="my-6 grid gap-4" onSubmit={submit}>
            <label>Email address<input className="auth-input" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            <label>Password<input className="auth-input" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={8} maxLength={256} required /></label>
            {signup && <small className="text-slate-500">Use at least 8 characters.</small>}
            {error && <p role="alert" className="text-red-600">{error}</p>}
            <button disabled={busy} className="rounded-lg bg-indigo-600 p-3 font-semibold text-white">{busy ? "Please wait…" : action}</button>
        </form>
        <Link className="text-indigo-600 underline" to={signup ? "/login" : "/signup"}>{signup ? "Already have an account? Log in" : "New here? Create an account"}</Link>
    </section>;
}
