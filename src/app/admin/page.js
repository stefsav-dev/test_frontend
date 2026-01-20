// app/dashboard/page.jsx
"use client";

import React, { useState } from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Card,
  CardContent,
  TextField,
  Select,
  FormControl,
  InputLabel,
  Button,
  Divider,
  Grid,
  useMediaQuery,
  useTheme,
  SwipeableDrawer,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Dashboard,
  BarChart,
  PieChart,
  Settings,
  Logout,
  CalendarToday,
  FilterList,
  Notifications,
  Search,
  TrendingUp,
  AccessTime,
  LocationOn,
  Person,
  Description,
  Close,
} from "@mui/icons-material";
import { BarChart as RechartsBarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Data for charts
const bankData = [
  { id: 1, name: "BCA", value: 25, color: "#3b82f6" },
  { id: 2, name: "BRI", value: 50, color: "#10b981" },
  { id: 3, name: "BNI", value: 45, color: "#f59e0b" },
  { id: 4, name: "DKI", value: 20, color: "#ef4444" },
  { id: 5, name: "Mandiri", value: 75, color: "#8b5cf6" },
  { id: 6, name: "Mega", value: 80, color: "#06b6d4" },
  { id: 7, name: "Flo", value: 25, color: "#f97316" },
];

const gateData = [
  { id: 1, name: "Gerbang 1", value: 30, color: "#3b82f6" },
  { id: 2, name: "Gerbang 2", value: 40, color: "#10b981" },
  { id: 3, name: "Gerbang 3", value: 55, color: "#f59e0b" },
  { id: 4, name: "Gerbang 4", value: 65, color: "#ef4444" },
  { id: 5, name: "Gerbang 5", value: 70, color: "#8b5cf6" },
];

const shiftData = [
  { id: 1, name: "Shift 1", value: 60, color: "#3b82f6" },
  { id: 2, name: "Shift 2", value: 20, color: "#10b981" },
  { id: 3, name: "Shift 3", value: 20, color: "#f59e0b" },
];

const ruasData = [
  { id: 1, name: "Ruas 1", value: 60, color: "#3b82f6" },
  { id: 2, name: "Ruas 2", value: 20, color: "#10b981" },
  { id: 3, name: "Ruas 3", value: 20, color: "#f59e0b" },
];

// Navigation items
const navItems = [
  { 
    id: 1, 
    text: "Laporan Lalin", 
    icon: <BarChart />, 
    href: "/dashboard/laporan",
    subItems: [
      { id: 1.1, text: "Laporan Per Hari", href: "/dashboard/laporan/harian" },
      { id: 1.2, text: "Laporan Per Bulan", href: "/dashboard/laporan/bulanan" },
      { id: 1.3, text: "Laporan Per Tahun", href: "/dashboard/laporan/tahunan" }
    ] 
  },
  { 
    id: 2, 
    text: "Master Gerbang", 
    icon: <LocationOn />, 
    href: "/admin/master-gerbang" 
  },
  { 
    id: 3, 
    text: "Master User", 
    icon: <Person />, 
    href: "/dashboard/master-user" 
  },
  { 
    id: 4, 
    text: "Report", 
    icon: <Description />, 
    href: "/dashboard/report" 
  },
];

export default function AdminDashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"));
  
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [filter, setFilter] = useState("hari-ini");
  const [activeNav, setActiveNav] = useState("/dashboard");
  const router = useRouter();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const toggleDrawer = () => {
    if (isMobile) {
      setMobileDrawerOpen(!mobileDrawerOpen);
    } else {
      setDrawerOpen(!drawerOpen);
    }
  };

  const handleNavigation = (href) => {
    setActiveNav(href);
    if (isMobile) {
      setMobileDrawerOpen(false);
    }
    router.push(href);
  };

  // Responsive sidebar width
  const drawerWidth = isMobile ? "100%" : drawerOpen ? 240 : 72;
  const mainContentMargin = isMobile ? 0 : drawerOpen ? "240px" : "72px";

  return (
    <Box className="min-h-screen bg-gray-50">
      {/* App Bar - Mobile Optimized */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1300,
          backgroundColor: "white",
          color: "#1f2937",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
          height: isMobile ? "56px" : "64px",
        }}
      >
        <Toolbar className="px-2 sm:px-4">
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleDrawer}
            sx={{ mr: 2 }}
            className="md:hidden"
          >
            <MenuIcon />
          </IconButton>

          {/* App Logo */}
          <Link href="/dashboard" className="flex items-center mr-4 no-underline flex-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center mr-2">
              <span className="text-white font-bold text-sm">TL</span>
            </div>
            <Typography 
              variant={isMobile ? "h6" : "h5"} 
              noWrap 
              component="div" 
              sx={{ fontWeight: 700 }}
              className="text-sm sm:text-base md:text-lg"
            >
              Toll-Logistics
            </Typography>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 mr-4">
            <Search className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-gray-700 w-48 lg:w-64"
            />
          </div>

          {/* Mobile Search Button */}
          <IconButton color="inherit" className="md:hidden mr-2">
            <Search />
          </IconButton>

          {/* Notification & Profile */}
          <IconButton color="inherit" className="mr-1 sm:mr-2">
            <Notifications />
          </IconButton>
          <div 
            className="flex items-center cursor-pointer" 
            onClick={handleMenuOpen}
          >
            <Avatar
              sx={{ 
                width: isMobile ? 32 : 36, 
                height: isMobile ? 32 : 36, 
                bgcolor: "#3b82f6",
                fontSize: isMobile ? "0.875rem" : "1rem"
              }}
              className="mr-2"
            >
              A
            </Avatar>
            <Typography 
              variant="body2" 
              className="hidden sm:block text-xs sm:text-sm"
            >
              Admin
            </Typography>
          </div>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <SwipeableDrawer
        anchor="left"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        onOpen={() => setMobileDrawerOpen(true)}
        sx={{
          "& .MuiDrawer-paper": {
            width: "280px",
            backgroundColor: "#1f2937",
            color: "white",
          },
        }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6">Menu</Typography>
          <IconButton onClick={() => setMobileDrawerOpen(false)} sx={{ color: "white" }}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: "#374151" }} />
        <MobileSidebarContent 
          activeNav={activeNav} 
          handleNavigation={handleNavigation} 
        />
      </SwipeableDrawer>

      {/* Desktop Sidebar Drawer */}
      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "#1f2937",
              color: "white",
              transition: "width 0.3s",
              overflowX: "hidden",
              mt: "64px",
              height: "calc(100vh - 64px)",
            },
          }}
        >
          <DesktopSidebarContent 
            drawerOpen={drawerOpen}
            activeNav={activeNav}
            handleNavigation={handleNavigation}
          />
        </Drawer>
      )}

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 180,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          },
        }}
      >
        <MenuItem key="profile" onClick={() => router.push("/dashboard/profile")}>
          <ListItemIcon>
            <Person fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <MenuItem key="settings" onClick={() => router.push("/dashboard/settings")}>
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <Divider />
        <MenuItem key="logout" onClick={() => router.push("/login")}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: isMobile ? 2 : 3,
          ml: mainContentMargin,
          transition: isMobile ? "none" : "margin-left 0.3s",
          mt: isMobile ? "56px" : "64px",
          width: isMobile ? "100%" : `calc(100% - ${drawerWidth})`,
        }}
      >
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <Typography 
            variant={isMobile ? "h5" : "h4"} 
            sx={{ fontWeight: 700, color: "#1f2937", mb: 1 }}
          >
            Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary" className="text-sm sm:text-base">
            Laporan Lalu Lintas Harian
          </Typography>
        </div>

        {/* Filter Section - Responsive */}
        <Card sx={{ mb: 3, boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)" }}>
          <CardContent className="p-3 sm:p-4">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="flex items-center">
                  <CalendarToday className="text-gray-400 mr-2 text-sm sm:text-base" />
                  <Typography variant="subtitle1" className="text-sm sm:text-base mr-2 sm:mr-4">
                    Tanggal
                  </Typography>
                  <TextField
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    size="small"
                    sx={{ width: isMobile ? "100%" : 200 }}
                    InputProps={{
                      sx: { fontSize: isMobile ? "0.875rem" : "1rem" }
                    }}
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex items-center">
                    <FilterList className="text-gray-400 mr-2 text-sm sm:text-base" />
                    <Typography variant="subtitle1" className="text-sm sm:text-base mr-2 sm:mr-4">
                      Filter
                    </Typography>
                    <FormControl size="small" sx={{ minWidth: isMobile ? "100%" : 200 }}>
                      <InputLabel sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}>
                        Pilih Filter
                      </InputLabel>
                      <Select
                        value={filter}
                        label="Pilih Filter"
                        onChange={(e) => setFilter(e.target.value)}
                        sx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                      >
                        <MenuItem key="hari-ini" value="hari-ini">Hari Ini</MenuItem>
                        <MenuItem key="kemarin" value="kemarin">Kemarin</MenuItem>
                        <MenuItem key="7-hari" value="7-hari">7 Hari Terakhir</MenuItem>
                        <MenuItem key="30-hari" value="30-hari">30 Hari Terakhir</MenuItem>
                        <MenuItem key="custom" value="custom">Custom Range</MenuItem>
                      </Select>
                    </FormControl>
                  </div>
                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: "#3b82f6",
                      "&:hover": { bgcolor: "#2563eb" },
                      fontSize: isMobile ? "0.75rem" : "0.875rem",
                      padding: isMobile ? "6px 12px" : "8px 16px",
                    }}
                  >
                    Terapkan
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Grid - Responsive */}
        <Grid container spacing={isMobile ? 2 : 3}>
          {/* Bank Comparison Chart */}
          <Grid item xs={12} lg={7} key="bank-chart">
            <Card sx={{ height: "100%", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)" }}>
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <Typography variant="h6" sx={{ fontWeight: 600 }} className="text-sm sm:text-base md:text-lg">
                    Perbandingan Bank
                  </Typography>
                  <TrendingUp className="text-blue-500" fontSize={isMobile ? "small" : "medium"} />
                </div>
                <div className="h-48 sm:h-64 md:h-72 lg:h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart data={bankData} margin={isMobile ? { top: 10, right: 10, left: 0, bottom: 20 } : { top: 20, right: 30, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="name" 
                        fontSize={isMobile ? 10 : 12}
                        tick={{ fill: '#6b7280' }}
                      />
                      <YAxis 
                        fontSize={isMobile ? 10 : 12}
                        tick={{ fill: '#6b7280' }}
                      />
                      <Tooltip
                        formatter={(value) => [`${value} ribu`, "Volume"]}
                        contentStyle={{ 
                          borderRadius: "8px", 
                          border: "none", 
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          fontSize: isMobile ? "0.75rem" : "0.875rem"
                        }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {bankData.map((entry) => (
                          <Cell key={`bank-cell-${entry.id}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1 sm:gap-2 mt-3">
                  {bankData.map((bank) => (
                    <div key={`bank-item-${bank.id}`} className="flex items-center p-1 sm:p-2 bg-gray-50 rounded text-xs sm:text-sm">
                      <div
                        className="w-2 h-2 sm:w-3 sm:h-3 rounded-full mr-1 sm:mr-2 flex-shrink-0"
                        style={{ backgroundColor: bank.color }}
                      />
                      <Typography variant="body2" className="flex-grow truncate">
                        {bank.name}
                      </Typography>
                      <Typography variant="body2" fontWeight="bold" className="ml-1">
                        {bank.value}
                      </Typography>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Grid>

          {/* Shift Distribution Pie Chart */}
          <Grid item xs={12} lg={5} key="shift-chart">
            <Card sx={{ height: "100%", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)" }}>
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <Typography variant="h6" sx={{ fontWeight: 600 }} className="text-sm sm:text-base md:text-lg">
                    Total Lalin per Shift
                  </Typography>
                  <AccessTime className="text-green-500" fontSize={isMobile ? "small" : "medium"} />
                </div>
                <div className="h-40 sm:h-48 md:h-56 lg:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={shiftData}
                        cx="50%"
                        cy="50%"
                        innerRadius={isMobile ? 40 : 50}
                        outerRadius={isMobile ? 60 : 80}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        labelLine={false}
                      >
                        {shiftData.map((entry) => (
                          <Cell key={`shift-cell-${entry.id}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => [`${value} ribu`, "Volume"]}
                        contentStyle={{ 
                          fontSize: isMobile ? "0.75rem" : "0.875rem" 
                        }}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-1 sm:space-y-2 mt-2">
                  {shiftData.map((shift) => (
                    <div key={`shift-item-${shift.id}`} className="flex items-center justify-between text-xs sm:text-sm">
                      <div className="flex items-center">
                        <div
                          className="w-2 h-2 sm:w-3 sm:h-3 rounded-full mr-1 sm:mr-2"
                          style={{ backgroundColor: shift.color }}
                        />
                        <Typography variant="body2">{shift.name}</Typography>
                      </div>
                      <Typography variant="body2" fontWeight="bold">
                        {shift.value}%
                      </Typography>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Grid>

          {/* Gate Performance Chart */}
          <Grid item xs={12} lg={7} key="gate-chart">
            <Card sx={{ height: "100%", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)" }}>
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <Typography variant="h6" sx={{ fontWeight: 600 }} className="text-sm sm:text-base md:text-lg">
                    Performa Gerbang
                  </Typography>
                  <LocationOn className="text-purple-500" fontSize={isMobile ? "small" : "medium"} />
                </div>
                <div className="h-48 sm:h-64 md:h-72 lg:h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart data={gateData} margin={isMobile ? { top: 10, right: 10, left: 0, bottom: 20 } : { top: 20, right: 30, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="name" 
                        fontSize={isMobile ? 10 : 12}
                        tick={{ fill: '#6b7280' }}
                      />
                      <YAxis 
                        fontSize={isMobile ? 10 : 12}
                        tick={{ fill: '#6b7280' }}
                      />
                      <Tooltip
                        formatter={(value) => [`${value} ribu`, "Kendaraan"]}
                        contentStyle={{ 
                          borderRadius: "8px", 
                          border: "none", 
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          fontSize: isMobile ? "0.75rem" : "0.875rem"
                        }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {gateData.map((entry) => (
                          <Cell key={`gate-cell-${entry.id}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1 sm:gap-2 mt-3">
                  {gateData.map((gate) => (
                    <div key={`gate-item-${gate.id}`} className="flex flex-col items-center p-1 sm:p-2 bg-gray-50 rounded">
                      <Typography variant="body2" className="font-medium mb-1 text-xs sm:text-sm truncate w-full text-center">
                        {gate.name}
                      </Typography>
                      <Typography variant="h6" fontWeight="bold" style={{ color: gate.color }} className="text-sm sm:text-base">
                        {gate.value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" className="text-xs">
                        ribu
                      </Typography>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Grid>

          {/* Ruas Distribution Pie Chart */}
          <Grid item xs={12} lg={5} key="ruas-chart">
            <Card sx={{ height: "100%", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)" }}>
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <Typography variant="h6" sx={{ fontWeight: 600 }} className="text-sm sm:text-base md:text-lg">
                    Total Lalin per Ruas
                  </Typography>
                  <BarChart className="text-orange-500" fontSize={isMobile ? "small" : "medium"} />
                </div>
                <div className="h-40 sm:h-48 md:h-56 lg:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={ruasData}
                        cx="50%"
                        cy="50%"
                        innerRadius={isMobile ? 40 : 50}
                        outerRadius={isMobile ? 60 : 80}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        labelLine={false}
                      >
                        {ruasData.map((entry) => (
                          <Cell key={`ruas-cell-${entry.id}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => [`${value}%`, "Persentase"]}
                        contentStyle={{ 
                          fontSize: isMobile ? "0.75rem" : "0.875rem" 
                        }}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-1 sm:space-y-2 mt-2">
                  {ruasData.map((ruas) => (
                    <div key={`ruas-item-${ruas.id}`} className="flex items-center justify-between text-xs sm:text-sm">
                      <div className="flex items-center">
                        <div
                          className="w-2 h-2 sm:w-3 sm:h-3 rounded-full mr-1 sm:mr-2"
                          style={{ backgroundColor: ruas.color }}
                        />
                        <Typography variant="body2">{ruas.name}</Typography>
                      </div>
                      <Typography variant="body2" fontWeight="bold">
                        {ruas.value}%
                      </Typography>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Summary Cards - Responsive Grid */}
        <Grid container spacing={isMobile ? 1.5 : 2} sx={{ mt: isMobile ? 1.5 : 2 }}>
          {[
            { id: 1, title: "Total Kendaraan", value: "250,000", change: "+12%", icon: "🚗", color: "blue" },
            { id: 2, title: "Rata-rata per Jam", value: "10,417", change: "+5%", icon: "⏱️", color: "green" },
            { id: 3, title: "Gerbang Tersibuk", value: "Gerbang 5", change: "70k", icon: "🏁", color: "purple" },
            { id: 4, title: "Bank Terpopuler", value: "Mega", change: "80k", icon: "🏦", color: "cyan" },
          ].map((card) => (
            <Grid item xs={6} sm={6} md={3} key={`summary-${card.id}`}>
              <Card sx={{ boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)", height: "100%" }}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <Typography 
                        color="text.secondary" 
                        variant="body2" 
                        className="text-xs sm:text-sm"
                      >
                        {card.title}
                      </Typography>
                      <Typography 
                        variant={isMobile ? "h6" : "h5"} 
                        sx={{ fontWeight: 700, mt: 0.5 }}
                        className="text-sm sm:text-base md:text-lg"
                      >
                        {card.value}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: card.change.startsWith("+") ? "#10b981" : "#ef4444",
                          mt: 0.5,
                        }}
                        className="text-xs sm:text-sm"
                      >
                        {card.change} dari kemarin
                      </Typography>
                    </div>
                    <div className={`p-2 sm:p-3 rounded-full bg-${card.color}-100`}>
                      <span className="text-lg sm:text-xl md:text-2xl">{card.icon}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

// Mobile Sidebar Component
function MobileSidebarContent({ activeNav, handleNavigation }) {
  return (
    <List>
      <ListItem disablePadding>
        <ListItemButton
          selected={activeNav === "/dashboard"}
          onClick={() => handleNavigation("/dashboard")}
          sx={{
            bgcolor: activeNav === "/dashboard" ? "#374151" : "transparent",
            "&:hover": { bgcolor: "#4b5563" },
          }}
        >
          <ListItemIcon sx={{ color: "white", minWidth: "40px" }}>
            <Dashboard />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>
      </ListItem>

      {navItems.map((item) => (
        <React.Fragment key={`mobile-nav-${item.id}`}>
          <ListItem disablePadding>
            <ListItemButton
              selected={activeNav === item.href}
              onClick={() => handleNavigation(item.href)}
              sx={{
                bgcolor: activeNav === item.href ? "#374151" : "transparent",
                "&:hover": { bgcolor: "#4b5563" },
              }}
            >
              <ListItemIcon sx={{ color: "white", minWidth: "40px" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
          {item.subItems && (
            <List component="div" disablePadding>
              {item.subItems.map((subItem) => (
                <ListItemButton 
                  key={`mobile-subitem-${subItem.id}`} 
                  sx={{ pl: 7 }}
                  selected={activeNav === subItem.href}
                  onClick={() => handleNavigation(subItem.href)}
                >
                  <ListItemText
                    primary={subItem.text}
                    primaryTypographyProps={{ fontSize: "0.875rem" }}
                  />
                </ListItemButton>
              ))}
            </List>
          )}
        </React.Fragment>
      ))}

      <Divider sx={{ borderColor: "#374151", my: 2 }} />

      <ListItem disablePadding>
        <ListItemButton
          selected={activeNav === "/dashboard/settings"}
          onClick={() => handleNavigation("/dashboard/settings")}
          sx={{
            bgcolor: activeNav === "/dashboard/settings" ? "#374151" : "transparent",
            "&:hover": { bgcolor: "#4b5563" },
          }}
        >
          <ListItemIcon sx={{ color: "white", minWidth: "40px" }}>
            <Settings />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItemButton>
      </ListItem>
    </List>
  );
}

// Desktop Sidebar Component
function DesktopSidebarContent({ drawerOpen, activeNav, handleNavigation }) {
  return (
    <>
      <Toolbar />
      <List>
        <ListItem key="dashboard" disablePadding sx={{ display: "block" }}>
          <ListItemButton
            selected={activeNav === "/dashboard"}
            onClick={() => handleNavigation("/dashboard")}
            sx={{
              minHeight: 48,
              justifyContent: drawerOpen ? "initial" : "center",
              px: 2.5,
              bgcolor: activeNav === "/dashboard" ? "#374151" : "transparent",
              "&:hover": {
                bgcolor: activeNav === "/dashboard" ? "#4b5563" : "#374151",
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: drawerOpen ? 3 : "auto",
                justifyContent: "center",
                color: "white",
              }}
            >
              <Dashboard />
            </ListItemIcon>
            <ListItemText
              primary="Dashboard"
              sx={{ opacity: drawerOpen ? 1 : 0 }}
            />
          </ListItemButton>
        </ListItem>

        {navItems.map((item) => (
          <React.Fragment key={`desktop-nav-${item.id}`}>
            <ListItem disablePadding sx={{ display: "block" }}>
              <ListItemButton
                selected={activeNav === item.href}
                onClick={() => handleNavigation(item.href)}
                sx={{
                  minHeight: 48,
                  justifyContent: drawerOpen ? "initial" : "center",
                  px: 2.5,
                  bgcolor: activeNav === item.href ? "#374151" : "transparent",
                  "&:hover": {
                    bgcolor: activeNav === item.href ? "#4b5563" : "#374151",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: drawerOpen ? 3 : "auto",
                    justifyContent: "center",
                    color: "white",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{ opacity: drawerOpen ? 1 : 0 }}
                />
              </ListItemButton>
              {item.subItems && drawerOpen && (
                <List component="div" disablePadding>
                  {item.subItems.map((subItem) => (
                    <ListItemButton 
                      key={`desktop-subitem-${subItem.id}`} 
                      sx={{ pl: 9 }}
                      selected={activeNav === subItem.href}
                      onClick={() => handleNavigation(subItem.href)}
                    >
                      <ListItemText
                        primary={subItem.text}
                        primaryTypographyProps={{ fontSize: "0.875rem" }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              )}
            </ListItem>
          </React.Fragment>
        ))}
      </List>

      <Divider sx={{ borderColor: "#374151", my: 2 }} />

      <List>
        <ListItem key="settings-nav" disablePadding sx={{ display: "block" }}>
          <ListItemButton
            selected={activeNav === "/dashboard/settings"}
            onClick={() => handleNavigation("/dashboard/settings")}
            sx={{
              minHeight: 48,
              justifyContent: drawerOpen ? "initial" : "center",
              px: 2.5,
              bgcolor: activeNav === "/dashboard/settings" ? "#374151" : "transparent",
              "&:hover": {
                bgcolor: activeNav === "/dashboard/settings" ? "#4b5563" : "#374151",
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: drawerOpen ? 3 : "auto",
                justifyContent: "center",
                color: "white",
              }}
            >
              <Settings />
            </ListItemIcon>
            <ListItemText
              primary="Settings"
              sx={{ opacity: drawerOpen ? 1 : 0 }}
            />
          </ListItemButton>
        </ListItem>
      </List>
    </>
  );
}