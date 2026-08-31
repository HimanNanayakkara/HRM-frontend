import { Box } from "@mui/material";
import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/SideBar"
import Topbar from "./components/TopBar"

export default function AppLayout() {

    const [collapsed, setCollapsed] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const location = useLocation();

    const pageTitles: Record<string, string> = {
        "/dashboard": "Dashboard",
        "/employees": "Employees",
        "/departments": "Departments",
        "/jobs": "Jobs",
        "/projects": "Projects",
        "/tasks": "Tasks",
        "/users": "Users",
        "/settings": "Settings",
        "/profile": "Profile",
    };

    const pageTitle =
        pageTitles[location.pathname] ?? "Dashboard";

    const handleToggleCollapse = () => {
        setCollapsed((previous) => !previous);
    };

    const handleDrawerToggle = () => {
        setDrawerOpen((previous) => !previous);
    };

    const handleDrawerClose = () => {
        setDrawerOpen(false);
    };

    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
                backgroundColor: "#F5F7F9",
            }}
        >

            {/* SIDEBAR */}
            <Sidebar
                collapsed={collapsed}
                onToggle={handleToggleCollapse}
                drawerOpen={drawerOpen}
                onDrawerClose={handleDrawerClose}
            />


            {/* RIGHT SIDE OF APPLICATION */}
            <Box
                sx={{
                    flex: 1,
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                }}
            >

                {/* TOPBAR */}
                <Topbar
                    collapsed={collapsed}
                    onToggleCollapse={handleToggleCollapse}
                    pageTitle={pageTitle}
                    onDrawerToggle={handleDrawerToggle}
                />


                {/* PAGE CONTENT */}
                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        padding: 3,
                        marginLeft:{xs:0, md: collapsed?"92px":"260px"}
                    }}
                >
                    <Outlet />
                </Box>

            </Box>

        </Box>
    );
}