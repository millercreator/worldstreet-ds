// adapted from Tremor Raw CategoryBar (Apache-2.0)

"use client"

import React from "react"

import {
  AvailableChartColors,
  AvailableChartColorsKeys,
  getColorClassName,
} from "@/lib/chart-utils"
import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const getMarkerBgColor = (
  marker: number | undefined,
  values: number[],
  colors: AvailableChartColorsKeys[],
): string => {
  if (marker === undefined) return ""

  if (marker === 0) {
    for (let index = 0; index < values.length; index++) {
      if (values[index] > 0) {
        return getColorClassName(colors[index], "bg")
      }
    }
  }

  let prefixSum = 0
  for (let index = 0; index < values.length; index++) {
    prefixSum += values[index]
    if (prefixSum >= marker) {
      return getColorClassName(colors[index], "bg")
    }
  }

  return getColorClassName(colors[values.length - 1], "bg")
}

const getPositionLeft = (
  value: number | undefined,
  maxValue: number,
): number => (value ? (value / maxValue) * 100 : 0)

const sumNumericArray = (arr: number[]) =>
  arr.reduce((prefixSum, num) => prefixSum + num, 0)

const formatNumber = (num: number): string => {
  if (Number.isInteger(num)) {
    return num.toString()
  }
  return num.toFixed(1)
}

const BarLabels = ({ values }: { values: number[] }) => {
  const sumValues = React.useMemo(() => sumNumericArray(values), [values])
  const labels = React.useMemo(
    () =>
      values.reduce<{ show: boolean; prefixSum: number; hidden: number }[]>(
        (acc, width) => {
          const prev = acc[acc.length - 1]
          const prefixSum = (prev?.prefixSum ?? 0) + width
          const hiddenBefore = prev?.hidden ?? 0
          const show =
            (width >= 0.1 * sumValues || hiddenBefore >= 0.09 * sumValues) &&
            sumValues - prefixSum >= 0.1 * sumValues &&
            prefixSum >= 0.1 * sumValues &&
            prefixSum < 0.9 * sumValues
          acc.push({ show, prefixSum, hidden: show ? 0 : hiddenBefore + width })
          return acc
        },
        [],
      ),
    [values, sumValues],
  )

  return (
    <div
      className={cn(
        // base
        "relative mb-2 flex h-5 w-full type-label",
        // text color
        "text-fg-secondary",
      )}
    >
      <div className="absolute bottom-0 left-0 flex items-center">0</div>
      {values.map((widthPercentage, index) => {
        const widthPositionLeft = getPositionLeft(widthPercentage, sumValues)

        return (
          <div
            key={`item-${index}`}
            className="flex items-center justify-end pr-1"
            style={{ width: `${widthPositionLeft}%` }}
          >
            {labels[index].show ? (
              <span
                className={cn("block translate-x-1/2 type-body-sm tabular-nums")}
              >
                {formatNumber(labels[index].prefixSum)}
              </span>
            ) : null}
          </div>
        )
      })}
      <div className="absolute bottom-0 right-0 flex items-center">
        {formatNumber(sumValues)}
      </div>
    </div>
  )
}

interface CategoryBarProps extends React.HTMLAttributes<HTMLDivElement> {
  values: number[]
  colors?: AvailableChartColorsKeys[]
  marker?: { value: number; tooltip?: string; showAnimation?: boolean }
  showLabels?: boolean
}

const CategoryBar = React.forwardRef<HTMLDivElement, CategoryBarProps>(
  (
    {
      values = [],
      colors = AvailableChartColors,
      marker,
      showLabels = true,
      className,
      ...props
    },
    forwardedRef,
  ) => {
    const markerBgColor = React.useMemo(
      () => getMarkerBgColor(marker?.value, values, colors),
      [marker, values, colors],
    )

    const maxValue = React.useMemo(() => sumNumericArray(values), [values])

    const adjustedMarkerValue = React.useMemo(() => {
      if (marker === undefined) return undefined
      if (marker.value < 0) return 0
      if (marker.value > maxValue) return maxValue
      return marker.value
    }, [marker, maxValue])

    const markerPositionLeft: number = React.useMemo(
      () => getPositionLeft(adjustedMarkerValue, maxValue),
      [adjustedMarkerValue, maxValue],
    )

    return (
      <div
        ref={forwardedRef}
        className={cn(className)}
        aria-label="Category bar"
        aria-valuenow={marker?.value}
        data-slot="category-bar"
        {...props}
      >
        {showLabels ? <BarLabels values={values} /> : null}
        <div className="relative flex h-2 w-full items-center">
          <div className="flex h-full flex-1 items-center gap-1 overflow-hidden rounded-full">
            {values.map((value, index) => {
              const barColor = colors[index] ?? "neutral"
              const percentage = (value / maxValue) * 100
              return (
                <div
                  key={`item-${index}`}
                  className={cn(
                    "h-full",
                    getColorClassName(
                      barColor as AvailableChartColorsKeys,
                      "bg",
                    ),
                    percentage === 0 && "hidden",
                  )}
                  style={{ width: `${percentage}%` }}
                />
              )
            })}
          </div>

          {marker !== undefined ? (
            <div
              className={cn(
                "absolute w-2 -translate-x-1/2",
                marker.showAnimation &&
                  "transform-gpu transition-all duration-slow ease-standard motion-reduce:transition-none",
              )}
              style={{
                left: `${markerPositionLeft}%`,
              }}
            >
              {marker.tooltip ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      aria-hidden="true"
                      className={cn(
                        "relative mx-auto h-4 w-1 rounded-full ring-2",
                        "ring-canvas",
                        markerBgColor,
                      )}
                    >
                      <div
                        aria-hidden
                        className="absolute size-7 -translate-x-[45%] -translate-y-[15%]"
                      ></div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>{marker.tooltip}</TooltipContent>
                </Tooltip>
              ) : (
                <div
                  className={cn(
                    "mx-auto h-4 w-1 rounded-full ring-2",
                    "ring-canvas",
                    markerBgColor,
                  )}
                />
              )}
            </div>
          ) : null}
        </div>
      </div>
    )
  },
)

CategoryBar.displayName = "CategoryBar"

export { CategoryBar, type CategoryBarProps }
