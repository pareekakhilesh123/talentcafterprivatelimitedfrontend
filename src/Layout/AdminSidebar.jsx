import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";
import { NavLink } from "react-router-dom";

// ICONS
import DashboardIcon from "@mui/icons-material/Dashboard";
import ArticleIcon from "@mui/icons-material/Article";
import BuildIcon from "@mui/icons-material/Build";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import WorkIcon from "@mui/icons-material/Work";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";

const drawerWidth = 240;

/* ACTIVE LINK STYLE */
const navStyle = {
  color: "#9ca3af",
  "& .MuiListItemIcon-root": {
    color: "#9ca3af",
  },
  "&.active": {
    backgroundColor: "#1f2937",
    color: "#fff",
    "& .MuiListItemIcon-root": {
      color: "#fff",
    },
  },
};

const SidebarContent = () => (
  <>
    <Toolbar />
    <List>

      <ListItemButton component={NavLink} to="/admin/dashboard" sx={navStyle}>
        <ListItemIcon>
          <DashboardIcon />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
      </ListItemButton>

      <ListItemButton component={NavLink} to="/admin/blogs" sx={navStyle}>
        <ListItemIcon>
          <ArticleIcon />
        </ListItemIcon>
        <ListItemText primary="Blogs" />
      </ListItemButton>

      <ListItemButton component={NavLink} to="/admin/services" sx={navStyle}>
        <ListItemIcon>
          <BuildIcon />
        </ListItemIcon>
        <ListItemText primary="Services" />
      </ListItemButton>

     <ListItemButton 
     component={NavLink} to="/admin/enquriy"
      sx={{ "&.active": { backgroundColor: "#1f2937" } }} > 
      <ListItemIcon sx={{ color: "#fff" }}>     <ContactMailIcon />

      </ListItemIcon> <ListItemText primary="Enquriy" /> 
      </ListItemButton>

      <ListItemButton component={NavLink} to="/admin/careers" sx={navStyle}>
        <ListItemIcon>
          <WorkIcon />
        </ListItemIcon>
        <ListItemText primary="Careers" />
      </ListItemButton>

      <ListItemButton component={NavLink} to="/admin/applications" sx={navStyle}>
        <ListItemIcon>
          <AssignmentIndIcon />
        </ListItemIcon>
        <ListItemText primary="Applications" />
      </ListItemButton>

    </List>
  </>
);

const AdminSidebar = ({ isMobile, mobileOpen, onClose }) => {
  return (
    <>
      {/* MOBILE DRAWER */}
      {isMobile && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={onClose}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              backgroundColor: "#111827",
              color: "#fff",
            },
          }}
        >
          <SidebarContent />
        </Drawer>
      )}

      {/* DESKTOP DRAWER */}
      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "#111827",
              color: "#fff",
            },
          }}
        >
          <SidebarContent />
        </Drawer>
      )}
    </>
  );
};

export default AdminSidebar;
