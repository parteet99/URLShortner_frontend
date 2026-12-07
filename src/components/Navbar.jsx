import {
    Menu,
    UserRound,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";

import { useLocation } from "react-router-dom";

const pageTitles = {
    "/": "Dashboard",
    "/urls": "My URLs",
    "/analytics": "Analytics",
    "/settings": "Settings",
};

const Navbar = ({
    isCollapsed,
    onToggleSidebar,
    onMobileMenuClick,
}) => {
    const { pathname } = useLocation();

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

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <UserRound size={18} />
                </div>

                <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-slate-700">
                        Guest User
                    </p>

                    <p className="text-xs text-slate-400">
                        Workspace
                    </p>
                </div>

            </div>

        </header>
    );
};

export default Navbar;