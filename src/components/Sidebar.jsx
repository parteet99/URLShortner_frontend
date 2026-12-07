import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Link2,
    Settings,
    X,
} from "lucide-react";

const menuItems = [
    {
        name: "Dashboard",
        path: "/",
        icon: LayoutDashboard,
    },
    {
        name: "My URLs",
        path: "/urls",
        icon: Link2,
    },
    {
        name: "Settings",
        path: "/settings",
        icon: Settings,
    },
];

const Sidebar = ({
    isCollapsed,
    isMobileOpen,
    onMobileClose,
}) => {
    return (
        <>
            {/* Mobile overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onMobileClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50
                flex h-dvh w-64 flex-col
                border-r border-slate-200 bg-white
                transition-all duration-300 ease-in-out
                lg:translate-x-0
                ${isCollapsed ? "lg:w-20" : "lg:w-64"}
                ${isMobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full"}`}
            >
                {/* Logo */}
                <div
                    className={`flex h-16 shrink-0 items-center
                    gap-3 border-b border-slate-100 px-4
                    ${isCollapsed ? "lg:justify-center lg:px-0" : ""}`}
                >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                        <Link2 size={22} />
                    </div>

                    <div
                        className={`min-w-0 flex-1
                        ${isCollapsed ? "lg:hidden" : ""}`}
                    >
                        <h1 className="whitespace-nowrap text-base font-bold text-slate-800">
                            URL Shortener
                        </h1>

                        <p className="whitespace-nowrap text-xs text-slate-500">
                            Link management
                        </p>
                    </div>

                    <button
                        onClick={onMobileClose}
                        className="text-slate-500 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
                    <p
                        className={`mb-3 px-3 text-xs font-semibold
                        uppercase tracking-wider text-slate-400
                        ${isCollapsed ? "lg:hidden" : ""}`}
                    >
                        Workspace
                    </p>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={onMobileClose}
                                title={item.name}
                                aria-label={item.name}
                                className={({ isActive }) =>
                                    `flex h-11 items-center gap-3
                                    rounded-lg px-3 text-sm font-medium
                                    transition-colors
                                    ${isCollapsed
                                        ? "lg:justify-center lg:px-0"
                                        : ""}
                                    ${isActive
                                        ? "bg-indigo-50 text-indigo-600"
                                        : "text-slate-600 hover:bg-slate-100"}`
                                }
                            >
                                <Icon
                                    size={20}
                                    className="shrink-0"
                                />

                                <span
                                    className={`whitespace-nowrap
                                    ${isCollapsed ? "lg:hidden" : ""}`}
                                >
                                    {item.name}
                                </span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Footer */}
                <div className="border-t border-slate-200 p-4">
                    <div className={isCollapsed ? "lg:hidden" : ""}>
                        <p className="text-sm font-medium text-slate-700">
                            URL Shortener
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                            Version 1.0.0
                        </p>
                    </div>

                    {isCollapsed && (
                        <p className="hidden text-center text-xs text-slate-400 lg:block">
                            v1.0
                        </p>
                    )}
                </div>
            </aside>
        </>
    );
};

export default Sidebar;