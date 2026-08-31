
import { Box, Typography } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import {getMenuItemsByRole} from "../configs/menuconfig" ;
import { NavLink } from "react-router-dom";
import "./sidebar.scss";

interface SidebarProps {
    collapsed: boolean;
    onToggle: () => void;
    drawerOpen?: boolean;
    onDrawerClose?: () => void;
}

export default function Sidebar({collapsed,onToggle,drawerOpen=false,onDrawerClose}:SidebarProps) {

    const { user } = useAuth();
    const menuItems=user?getMenuItemsByRole(user.role):[];

    return (
        <>
        <Box className={`sidebar ${collapsed?"collapsed":""}`}>
        <Box className="sidebar-menu">
        {menuItems.map((item)=>{
            const Icon=item.icon;
            return(            
            <NavLink key={item.path} to={item.path} className={({isActive})=>`sidebar-item ${isActive?"active":""}`}>
                <Icon size={20}/>
                {!collapsed && (
                    <Typography className="sidebar-label">
                        {item.label}
                    </Typography>
                
                )}

            </NavLink>
            );
        })}
        </Box>
        </Box>
        </>
    );
}