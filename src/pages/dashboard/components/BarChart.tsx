import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography, useTheme } from "@mui/material";
import type { ChartData } from "../hooks/useDashboardData";

interface BarChartProps {
  data: ChartData;
}

/**
 * Bar Chart Component
 * Displays categorical comparisons
 */
export default function BarChart({ data }: BarChartProps) {
  const theme = useTheme();

  // Transform recharts data format
  const chartData = data.data.labels.map((label: string, index: number) => ({
    name: label,
    value: data.data.datasets[0].data[index],
  }));

  const barColor = data.data.datasets[0].backgroundColor || "#197BBD";

  return (
    <Box
      sx={{
        width: "100%",
        height: 400,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius:3,
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
        {data.title}
      </Typography>

      <ResponsiveContainer width="100%" height={350}>
        <RechartsBarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={theme.palette.divider}
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke={theme.palette.text.secondary}
            style={{ fontSize: "12px" }}
          />
          <YAxis stroke={theme.palette.text.secondary} style={{ fontSize: "12px" }} />
          <Tooltip
            formatter={(value: any) => {
              // If value looks like percentage, format as %
              if (value >= 0 && value <= 100) {
                return `${value}%`;
              }
              return value.toLocaleString();
            }}
            contentStyle={{
              backgroundColor: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: "8px",
            }}
            cursor={{ fill: "rgba(0, 0, 0, 0.05)" }}
          />
          <Legend
            verticalAlign="top"
            height={36}
            wrapperStyle={{ paddingBottom: "20px" }}
          />
          <Bar
            dataKey="value"
            fill={barColor}
            radius={[8, 8, 0, 0]}
            isAnimationActive={true}
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </Box>
  );
}