import { PieChart as RechartsPieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import { Box, Typography, useTheme } from "@mui/material";
import type { ChartData } from "../hooks/useDashboardData";

interface PieChartProps {
  data: ChartData;
  isDoughnut?: boolean;
}


export default function PieChart({ data, isDoughnut = false }: PieChartProps) {
  const theme = useTheme();

  // Transform recharts data format
  const chartData = data.data.labels.map((label: string, index: number) => ({
    name: label,
    value: data.data.datasets[0].data[index],
  }));

  const colors = data.data.datasets[0].backgroundColor || [
    "#197BBD",
    "#125E8A",
    "#204B57",
    "#16A34A",
    "#F59E0B",
    "#DC2626",
  ];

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
        <RechartsPieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={isDoughnut ? 100 : 120}
            innerRadius={isDoughnut ? 60 : 0}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry: any, index: number) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: any) => value.toLocaleString()}
            contentStyle={{
              backgroundColor: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: "8px",
            }}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            wrapperStyle={{ paddingTop: "20px" }}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </Box>
  );
}