/**
 * Chart colors for Recharts/Highcharts (SVG). Uses hex/rgba for reliable
 * rendering in dark mode. Aligned with design system chart tokens.
 */

// Series colors – distinct and legible on dark backgrounds
export const CHART_1 = "#60a5fa"; // blue
export const CHART_2 = "#34d399"; // emerald
export const CHART_3 = "#fbbf24"; // amber
export const CHART_4 = "#a78bfa"; // violet
export const CHART_5 = "#f472b6"; // pink

// Bar chart – three distinct colors for Revenue, Cost, Profit
export const BAR_REVENUE = "#60a5fa";
export const BAR_COST = "#a78bfa";
export const BAR_PROFIT = "#34d399";

// Axes and labels
export const AXIS_TICK = "#94a3b8";
export const AXIS_LABEL = "#94a3b8";
export const LEGEND_LABEL = "#cbd5e1";

// Grid
export const GRID_STROKE = "rgba(148, 163, 184, 0.25)";

// Tooltip – dark bg with light text for contrast
export const TOOLTIP_BG = "#1e293b";
export const TOOLTIP_TEXT = "#f1f5f9";
export const TOOLTIP_BORDER = "#334155";

// Highcharts-specific (unchanged)
export const CHART_LINE = CHART_1;
export const CHART_VOLUME = "rgba(52, 211, 153, 0.5)";
