import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import MyUrls from "./pages/MyUrls";
import Analytics from "./pages/Analytics";
import Guest from "./pages/Guest";
import Auth from "./pages/Auth";
import api from "./api/axios";

export default function App() {
    const [session,setSession] = useState(null);
    const [error,setError] = useState(false);
    const [attempt,retry] = useState(0);
    useEffect(() => {
        let active = true;
        api.get("/api/auth/session").then(({data}) => { if(active) setSession(data); })
            .catch(() => { if(active) setError(true); });
        return () => { active=false; };
    },[attempt]);
    if (!session) return <main className="p-8">{error ? <button onClick={() => {setError(false);retry(attempt+1);}}>Could not load your workspace. Try again</button> : "Loading workspace…"}</main>;
    const guest = <Guest session={session} setSession={setSession}/>;
    const login = <Navigate to="/login" replace/>;
    return <Routes>
        <Route element={<DashboardLayout user={session.user}/>}>
            <Route index element={session.user ? <Dashboard/> : guest}/>
            <Route path="urls" element={session.user ? <MyUrls/> : login}/>
            <Route path="analytics" element={session.user ? <Analytics/> : login}/>
            <Route path="settings" element={<Settings/>}/>
            {["login","signup"].map(path => <Route key={path} path={path} element={session.user ? <Navigate to="/urls" replace/> : <Auth key={path} signup={path==="signup"} setSession={setSession}/>}/>)}
        </Route>
        <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>;
}
