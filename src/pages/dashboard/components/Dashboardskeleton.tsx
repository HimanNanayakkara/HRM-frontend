import { Box, Card, Skeleton, Grid, useTheme, useMediaQuery } from "@mui/material";

/**
 * Dashboard Skeleton Component
 * Shows loading state with skeleton cards and charts
 */
export default function DashboardSkeleton() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (

    <Box sx={{ width: "100%" }}>
      {/* Counters Skeleton */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Grid key={`counter-${i}`} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                p: 3,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                height: "100%",
              }}
            >
              {/* Header skeleton */}
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Skeleton variant="text" width="40%" height={20} />
                <Skeleton variant="circular" width={44} height={44} />
              </Box>
 
              {/* Value skeleton */}
              <Skeleton variant="text" width="60%" height={40} />
 
              {/* Trend skeleton */}
              <Skeleton variant="text" width="50%" height={16} />
            </Card>
          </Grid>
        ))}
      </Grid>
 
      {/* Charts Skeleton */}
      <Grid container spacing={2}>
        {/* Chart 1 */}
        <Grid key="chart-1" size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Skeleton variant="text" width="30%" height={24} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" width="100%" height={350} />
          </Card>
        </Grid>
 
        {/* Chart 2 */}
        <Grid key="chart-2" size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Skeleton variant="text" width="40%" height={24} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" width="100%" height={350} />
          </Card>
        </Grid>
 
        {/* Chart 3 */}
        <Grid key="chart-3" size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Skeleton variant="text" width="35%" height={24} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" width="100%" height={350} />
          </Card>
        </Grid>
 
        {/* Chart 4 */}
        <Grid key="chart-4" size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Skeleton variant="text" width="32%" height={24} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" width="100%" height={350} />
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}