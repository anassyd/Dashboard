import { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Link, useLocation } from "react-router-dom";

import HomeOutlined from "@mui/icons-material/HomeOutlined";
import PeopleOutlined from "@mui/icons-material/PeopleOutlined";
import ContactsOutlined from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlined from "@mui/icons-material/ReceiptOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlined from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlined from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import PieChartOutlined from "@mui/icons-material/PieChartOutlined";
import TimelineOutlined from "@mui/icons-material/TimelineOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import MapOutlined from "@mui/icons-material/MapOutlined";

import { useTheme } from "@mui/material/styles";
import { tokens } from "../../theme";
import profileImg from "../../assets/IMG_8147.jpg";

const SideBar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <Box
      sx={{
        "& .ps-sidebar-container": {
          background: `${colors.primary[600]} !important`,
          color: `${colors.grey[100]} !important`,
          borderRight: "none !important",
        },
        "& .ps-sidebar-root": {
          borderRight: "none !important",
        },
        "& .ps-menu-button:hover": {
          background: "transparent !important",
          color: `${colors.greenAccent[400]} !important`,
          transition: "color 0.3s ease",
        },
        // ✅ نغيّر لون النص فقط عند التفعيل
        "& .ps-menu-button.ps-active": {
          background: "transparent !important",
          color: `${colors.greenAccent[400]} !important`,
        },
      }}
    >
      <Sidebar collapsed={isCollapsed}>
        <Menu iconShape="square">
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlined /> : undefined}
            style={{
              margin: "10px 0 20px 0",
              color: colors.grey[100],
            }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="15px"
              >
                <Typography variant="h3" color={colors.grey[100]}>
                  Dashboard
                </Typography>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlined />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          {!isCollapsed && (
            <Box mb="25px" textAlign="center">
              <img
                src={profileImg}
                alt="profile"
                style={{
                  width: "90px",
                  height: "90px",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
              />
              <Typography variant="h2" fontWeight="bold" sx={{ mt: "10px" }}>
                Anas
              </Typography>
              <Typography
                variant="h6"
                color={colors.greenAccent[300]}
                sx={{ letterSpacing: "0.5px" }}
              >
                Admin
              </Typography>
            </Box>
          )}

          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <MenuItem
              icon={<HomeOutlined />}
              component={<Link to="/" />}
              active={currentPath === "/"}
            >
              Dashboard
            </MenuItem>

            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: "15px 0 5px 20px" }}
            >
              Data
            </Typography>

            <MenuItem
              icon={<PeopleOutlined />}
              component={<Link to="/team" />}
              active={currentPath === "/team"}
            >
              Team
            </MenuItem>

            <MenuItem
              icon={<ContactsOutlined />}
              component={<Link to="/contacts" />}
              active={currentPath === "/contacts"}
            >
              Contacts
            </MenuItem>

            <MenuItem
              icon={<ReceiptOutlined />}
              component={<Link to="/invoices" />}
              active={currentPath === "/invoices"}
            >
              Invoices Balances
            </MenuItem>

            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: "15px 0 5px 20px" }}
            >
              Pages
            </Typography>

            <MenuItem
              icon={<PersonOutlined />}
              component={<Link to="/form" />}
              active={currentPath === "/form"}
            >
              Profile Form
            </MenuItem>

            <MenuItem
              icon={<CalendarTodayOutlined />}
              component={<Link to="/calendar" />}
              active={currentPath === "/calendar"}
            >
              Calendar
            </MenuItem>

            <MenuItem
              icon={<HelpOutlineOutlined />}
              component={<Link to="/faq" />}
              active={currentPath === "/faq"}
            >
              FAQ Page
            </MenuItem>

            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: "15px 0 5px 20px" }}
            >
              Charts
            </Typography>

            <MenuItem
              icon={<BarChartOutlined />}
              component={<Link to="/bar" />}
              active={currentPath === "/bar"}
            >
              Bar Chart
            </MenuItem>

            <MenuItem
              icon={<PieChartOutlined />}
              component={<Link to="/pie" />}
              active={currentPath === "/pie"}
            >
              Pie Chart
            </MenuItem>

            <MenuItem
              icon={<TimelineOutlined />}
              component={<Link to="/line" />}
              active={currentPath === "/line"}
            >
              Line Chart
            </MenuItem>

            <MenuItem
              icon={<MapOutlined />}
              component={<Link to="/map" />}
              active={currentPath === "/map"}
            >
              Geography
            </MenuItem>
          </Box>
        </Menu>
      </Sidebar>
    </Box>
  );
};

export default SideBar;
