import {
    Menu,
    Sun, Moon,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";

import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { Link, useLocation } from "react-router-dom";

const pageTitles = {
    "/": "Dashboard",
    "/urls": "My URLs",
    "/analytics": "Analytics",
    "/settings": "Settings",
};

const Navbar = ({
    user, isCollapsed,
    onToggleSidebar,
    onMobileMenuClick,
}) => {
    const { pathname } = useLocation();

    const [dark,setDark] = useState(document.documentElement.dataset.theme === "dark");
    function toggleTheme() {
        const theme = dark ? "light" : "dark";
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme",theme);
        setDark(!dark);
    }
    async function logout() {
        try {
            await api.post("/api/auth/logout");
            window.location.assign("/");
        } catch { toast.error("Could not log out. Try again."); }
    }

    const title =
        pageTitles[pathname] ||
        (pathname.startsWith("/urls/")
            ? "URL Details"
            : "URL Shortener");

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">

            {/* Left section */}
            <div className="flex items-center gap-3">

                {/* Desktop toggle */}
                <button
                    onClick={onToggleSidebar}
                    title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-expanded={!isCollapsed}
                    className="hidden rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 lg:flex"
                >
                    {isCollapsed ? (
                        <PanelLeftOpen size={21} />
                    ) : (
                        <PanelLeftClose size={21} />
                    )}
                </button>

                {/* Mobile toggle */}
                <button
                    onClick={onMobileMenuClick}
                    aria-label="Open sidebar"
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                >
                    <Menu size={22} />
                </button>

                <div className="h-6 w-px bg-slate-200" />

                <h2 className="text-base font-semibold text-slate-800 sm:text-lg">
                    {title}
                </h2>

            </div>

            {/* User profile */}
            <div className="flex items-center gap-3">

                <button onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="rounded-lg p-2 hover:bg-slate-100">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
                {user ? <>
                    <span className="hidden max-w-48 truncate text-sm sm:block">{user}</span>
                    <button onClick={logout}>Log out</button>
                </> : <>
                    <Link to="/login">Log in</Link>
                    <Link to="/signup" className="rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white">Sign up</Link>
                </>}

            </div>

        </header>
    );
};

export default Navbar;