import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Grid, Alert, useTheme } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { useDashboardData } from "../dashboard/hooks/useDashboardData";
import CounterCard from "../dashboard/components/CounterCard";
import PieChart from "../dashboard/components/PieChart";
import LineChart from "../dashboard/components/LineChart";
import BarChart from "../dashboard/components/BarChart";
import DashboardSkeleton from "../dashboard/components/Dashboardskeleton";

/**
 * Dashboard Page
 * Role-aware dashboard that shows different data based on user role
 * Currently implements ADMIN dashboard
 */
export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();

  // Fetch dashboard data based on role
  const { data, loading, error } = useDashboardData(user?.role || null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [user, authLoading, navigate]);

  // Show loading skeleton
  if (loading || authLoading) {
    return (
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <DashboardSkeleton />
      </Box>
    );
  }

  // Show error state
  if (error || !data) {
    return (
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          Failed to load dashboard data. Please refresh or try again later.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Counters Section */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {data.counters.map((counter) => (
          <Grid
            size={{
                xs:12,sm:6,md:4,lg:2.4
            }}
            
            key={counter.id}
            sx={{
              display: "flex",
            }}
          >
            <CounterCard data={counter} />
          </Grid>
        ))}
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={2}>
        {/* First two charts: 50% width each */}
        {data.charts.slice(0, 2).map((chart) => (
          <Grid size={{xs:12,md:6}} key={chart.id}>
            <Box
              sx={{
                backgroundColor: theme.palette.background.paper,
                borderRadius: "12px",
                p: 3,
                border: `1px solid ${theme.palette.divider}`,
                height: "100%",
              }}
            >
              {chart.type === "pie" || chart.type === "doughnut" ? (
                <PieChart data={chart} isDoughnut={chart.type === "doughnut"} />
              ) : chart.type === "line" ? (
                <LineChart data={chart} />
              ) : (
                <BarChart data={chart} />
              )}
            </Box>
          </Grid>
        ))}

        {/* Last two charts: 50% width each */}
        {data.charts.slice(2, 4).map((chart) => (
          <Grid size={{xs:12,md:6}}  key={chart.id}>
            <Box
              sx={{
                backgroundColor: theme.palette.background.paper,
                borderRadius: "12px",
                p: 3,
                border: `1px solid ${theme.palette.divider}`,
                height: "100%",
              }}
            >
              {chart.type === "pie" || chart.type === "doughnut" ? (
                <PieChart data={chart} isDoughnut={chart.type === "doughnut"} />
              ) : chart.type === "line" ? (
                <LineChart data={chart} />
              ) : (
                <BarChart data={chart} />
              )}
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}