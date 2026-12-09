import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const DashboardLayout = ({ user }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed((prev) => !prev);
    };

    return (
        <div className="min-h-screen w-full bg-slate-50">

            <Sidebar
                isCollapsed={isCollapsed}
                isMobileOpen={isMobileOpen}
                onMobileClose={() => setIsMobileOpen(false)}
            />

            <div
                className={`min-h-screen min-w-0
                transition-[margin] duration-300 ease-in-out
                ${isCollapsed ? "lg:ml-20" : "lg:ml-64"}`}
            >
                <Navbar user={user}
                    isCollapsed={isCollapsed}
                    onToggleSidebar={toggleSidebar}
                    onMobileMenuClick={() => setIsMobileOpen(true)}
                />

                <main className="w-full p-4 sm:p-6">
                    <Outlet />
                </main>
            </div>

        </div>
    );
};

export default DashboardLayout;