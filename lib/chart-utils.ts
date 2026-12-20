// adapted from Tremor Raw chartColors, getYAxisDomain and hasOnlyOneValueForKey (Apache-2.0)

export type ColorUtility = "bg" | "stroke" | "fill" | "text";

export const chartColors = {
  "chart-1": { bg: "bg-chart-1", stroke: "stroke-chart-1", fill: "fill-chart-1", text: "text-chart-1" },
  "chart-2": { bg: "bg-chart-2", stroke: "stroke-chart-2", fill: "fill-chart-2", text: "text-chart-2" },
  "chart-3": { bg: "bg-chart-3", stroke: "stroke-chart-3", fill: "fill-chart-3", text: "text-chart-3" },
  "chart-4": { bg: "bg-chart-4", stroke: "stroke-chart-4", fill: "fill-chart-4", text: "text-chart-4" },
  "chart-5": { bg: "bg-chart-5", stroke: "stroke-chart-5", fill: "fill-chart-5", text: "text-chart-5" },
  "chart-6": { bg: "bg-chart-6", stroke: "stroke-chart-6", fill: "fill-chart-6", text: "text-chart-6" },
  neutral: { bg: "bg-fg-muted", stroke: "stroke-fg-muted", fill: "fill-fg-muted", text: "text-fg-muted" },
} as const satisfies Record<string, Record<ColorUtility, string>>;

export type AvailableChartColorsKeys = keyof typeof chartColors;

export const AvailableChartColors = Object.keys(chartColors).filter((k) => k !== "neutral") as AvailableChartColorsKeys[];

export const constructCategoryColors = (
  categories: string[],
  colors: AvailableChartColorsKeys[],
): Map<string, AvailableChartColorsKeys> => {
  const categoryColors = new Map<string, AvailableChartColorsKeys>();
  categories.forEach((category, index) => {
    categoryColors.set(category, colors[index % colors.length]);
  });
  return categoryColors;
};

export const getColorClassName = (color: AvailableChartColorsKeys, type: ColorUtility): string =>
  chartColors[color]?.[type] ?? chartColors.neutral[type];

export const getYAxisDomain = (autoMinValue: boolean, minValue: number | undefined, maxValue: number | undefined) => {
  const minDomain = autoMinValue ? "auto" : (minValue ?? 0);
  const maxDomain = maxValue ?? "auto";
  return [minDomain, maxDomain];
};

export function hasOnlyOneValueForKey(array: Record<string, unknown>[], keyToCheck: string): boolean {
  const values: unknown[] = [];
  for (const obj of array) {
    if (Object.prototype.hasOwnProperty.call(obj, keyToCheck)) {
      values.push(obj[keyToCheck]);
      if (values.length > 1) return false;
    }
  }
  return true;
}
