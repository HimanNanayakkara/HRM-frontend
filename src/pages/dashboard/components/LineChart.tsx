import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography, useTheme } from "@mui/material";
import type { ChartData } from "../hooks/useDashboardData";

interface LineChartProps {
  data: ChartData;
}

/**
 * Line Chart Component
 * Displays trends over time
 */
export default function LineChart({ data }: LineChartProps) {
  const theme = useTheme();

  // Transform recharts data format
  const chartData = data.data.labels.map((label: string, index: number) => ({
    name: label,
    value: data.data.datasets[0].data[index],
  }));

  const lineColor = data.data.datasets[0].borderColor || "#197BBD";
  const fillColor = data.data.datasets[0].backgroundColor || "rgba(25, 123, 189, 0.1)";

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
        <RechartsLineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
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
            formatter={(value: any) => value.toLocaleString()}
            contentStyle={{
              backgroundColor: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: "8px",
            }}
            cursor={{ stroke: theme.palette.divider }}
          />
          <Legend
            verticalAlign="top"
            height={36}
            wrapperStyle={{ paddingBottom: "20px" }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={lineColor}
            fill={fillColor}
            strokeWidth={2}
            dot={{ fill: lineColor, r: 4 }}
            activeDot={{ r: 6 }}
            isAnimationActive={true}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </Box>
  );
}