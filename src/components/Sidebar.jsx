import { NavLink } from "react-router-dom";
import { LayoutDashboard, Link2, BarChart3, Settings, X } from "lucide-react";

const menuItems = [
    {
        name: "Dashboard",
        path: "/",
        icon: LayoutDashboard
    },
    {
        name: "My URLs",
        path: "/urls",
        icon: Link2
    },
    {
        name: "Settings",
        path: "/settings",
        icon: Settings,
    }
]

const Sidebar = ({isOpen, onClose}) => {
    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex
                w-64 flex-col border-r border-slate-200
                bg-white transition-transform duration-300
                lg:translate-x-0
                ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* logo */}
                <div className="flex h-20 items-center justify-between px-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
                            <Link2 size={24} />
                        </div>

                        <div>
                            <span className="text-lg font-bold">
                                URL Shortner
                            </span>
                            <p className="text-xs text-slate-500">
                                Link management
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-500 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* navigation */}
                <nav className="flex-1 space-y-1 px-4 py-6">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Workspace
                    </p>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg
                                    px-4 py-3 text-sm font-medium
                                    transition-colors ${isActive
                                        ? "bg-indigo-50 text-indigo-600"
                                        : "text-slate-600 hover:bg-slate-100"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* sidebar footer */}
                <div className="border-t border-slate-200 p-5">
                    <p className="text-sm font-medium text-slate-700">
                        URL Shortner
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        Version 1.0.0
                    </p>

                </div>
            </aside>
        </>
    )
}

export default Sidebar;