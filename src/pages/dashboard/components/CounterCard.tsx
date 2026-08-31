import { useNavigate } from "react-router-dom";
import { Card, Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import { TrendingUp, TrendingDown } from "lucide-react";
import * as Icons from "lucide-react";
import type { CounterCard as CounterCardType } from "../hooks/useDashboardData";

interface CounterCardProps {
  data: CounterCardType;
}

/**
 * Counter Card Component
 * Displays single metric with icon, value, and optional trend
 * Clickable if clickAction is provided
 */
export default function CounterCard({ data }: CounterCardProps) {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Get icon component from lucide-react
  const IconComponent = (Icons as any)[data.icon] || Icons.BarChart3;

  // Color mapping
  const colorMap = {
    primary: theme.palette.primary.main,
    success: theme.palette.success.main,
    warning: theme.palette.warning.main,
    error: theme.palette.error.main,
  };

  const cardColor = colorMap[data.color];

  const handleClick = () => {
    if (data.clickAction) {
      navigate(data.clickAction);
    }
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        p: isMobile ? 2 : 3,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        cursor: data.clickAction ? "pointer" : "default",
        transition: "all 200ms ease-in-out",
        height: "100%",
        border: "1px solid",
        borderColor: theme.palette.divider,
        backgroundColor: theme.palette.background.paper,
        borderRadius:3,

        "&:hover": data.clickAction
          ? {
              boxShadow: theme.shadows[8],
              transform: "translateY(-2px)",
              borderColor: cardColor,
            }
          : {},
      }}
    >
      {/* Header: Icon + Label */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: "13px",
            fontWeight: 500,
            color: theme.palette.text.secondary,
            
            letterSpacing: "0.5px",
            flex: 1,
          }}
        >
          {data.label}
        </Typography>

        {/* Icon */}
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: "10px",
            backgroundColor: `${cardColor}15`, // 15% opacity
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconComponent size={24} color={cardColor} strokeWidth={2} />
        </Box>
      </Box>

      {/* Value */}
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: theme.palette.text.primary,
            fontSize: isMobile ? "28px" : "36px",
          }}
        >
          {data.value.toLocaleString()}
        </Typography>
      </Box>

      {/* Trend (optional) */}
      {data.trend && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {data.trend.isPositive ? (
            <TrendingUp size={16} color={theme.palette.success.main} />
          ) : (
            <TrendingDown size={16} color={theme.palette.warning.main} />
          )}

          <Typography
            variant="caption"
            sx={{
              fontSize: "12px",
              color: data.trend.isPositive
                ? theme.palette.success.main
                : theme.palette.warning.main,
              fontWeight: 600,
            }}
          >
            {data.trend.isPositive ? "+" : ""}
            {data.trend.value} {data.trend.label}
          </Typography>
        </Box>
      )}
    </Card>
  );
}