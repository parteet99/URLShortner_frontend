import { Menu, UserRound } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageTitles = {
    "/": "Dashboard",
    "/urls": "My URLs",
    "/analytics": "Analytics",
    "/settings": "Settings",
};

const Navbar = ({ onMenuClick }) => {
    const { pathname } = useLocation();

    const title =
        pageTitles[pathname] ||
        (pathname.startsWith("/urls/")
            ? "URL Details"
            : "URL Shortener");

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={24} />
                </button>

                <h2 className="text-xl font-semibold text-slate-800">
                    {title}
                </h2>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <UserRound size={20} />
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