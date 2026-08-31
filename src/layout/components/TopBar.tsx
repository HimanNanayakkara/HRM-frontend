import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { AppBar, Avatar, Box, Divider, IconButton, Menu, MenuItem, Toolbar, Typography } from "@mui/material";
import { LogOut, MenuIcon, Settings, User } from "lucide-react";
import logo from "../../assets/logo.png";

interface TopbarProps {
    
    onToggleCollapse: () => void;
    pageTitle: string;
}

export default function TopBar({onToggleCollapse,pageTitle}:TopbarProps){
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); 
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleProfileClick = (
        event: React.MouseEvent<HTMLElement>
    ) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        handleMenuClose();
        navigate("/login");
    };
    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                backgroundColor: "#FFFFFF",
                color: "#204B57",
                borderBottom: "1px solid #E8EEF1",
            }}
        >
            <Toolbar
                sx={{
                    minHeight: "64px",
                    display: "flex",
                    justifyContent: "space-between",
                    px: 3,
                }}
            >

                {/* LEFT SIDE */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <IconButton
                        onClick={onToggleCollapse}
                        sx={{
                            color: "#204B57",
                        }}
                    >
                        <MenuIcon size={22} />
                    </IconButton>

                    <Box
                        component="img"
                        src={logo}
                        alt="Logo"
                        onClick={() => navigate("/dashboard")}
                        sx={{
                            height: 35,
                            width: "auto",
                        }}
                    />


                </Box>
                    <Typography
                        sx={{
                            fontSize: "1.1rem",
                            fontWeight: 600,
                            color: "#204B57",
                            flex:1,
                            textAlign:"center"

                        }}
                    >
                        {pageTitle}
                    </Typography>

                {/* RIGHT SIDE */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >

                    {/* PROFILE BUTTON */}
                    <IconButton
                        onClick={handleProfileClick}
                        sx={{
                            p: 0.5,
                        }}
                    >
                        <Avatar
                            sx={{
                                width: 40,
                                height: 40,
                                backgroundColor: "#197BBD",
                                fontSize: "0.9rem",
                                fontWeight: 600,
                            }}
                        >
                            {user?.username
                                ?.charAt(0)
                                .toUpperCase()}
                        </Avatar>
                    </IconButton>


                    {/* PROFILE MENU */}
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleMenuClose}
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                        }}
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "right",
                        }}
                    >

                        {/* USER INFORMATION */}
                        <Box
                            sx={{
                                px: 2,
                                py: 1,
                                minWidth: 180,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontWeight: 600,
                                    color: "#204B57",
                                }}
                            >
                                {user?.username}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.8rem",
                                    color: "#6B7C85",
                                }}
                            >
                                {user?.role}
                            </Typography>
                        </Box>

                        <Divider />


                        {/* PROFILE */}
                        <MenuItem
                            onClick={() => {
                                handleMenuClose();
                                navigate("/profile");
                            }}
                        >
                            <User size={18} />

                            <Typography sx={{ ml: 1 }}>
                                Profile
                            </Typography>
                        </MenuItem>


                        {/* SETTINGS */}
                        <MenuItem
                            onClick={() => {
                                handleMenuClose();
                                navigate("/settings");
                            }}
                        >
                            <Settings size={18} />

                            <Typography sx={{ ml: 1 }}>
                                Settings
                            </Typography>
                        </MenuItem>


                        <Divider />


                        {/* LOGOUT */}
                        <MenuItem
                            onClick={handleLogout}
                            sx={{
                                color: "#D32F2F",
                            }}
                        >
                            <LogOut size={18} />

                            <Typography sx={{ ml: 1 }}>
                                Logout
                            </Typography>
                        </MenuItem>

                    </Menu>

                </Box>

            </Toolbar>
        </AppBar>
    );
}