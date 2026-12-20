// adapted from Tremor Raw ProgressBar (Apache-2.0)

import React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const progressBarVariants = cva("h-full flex-col rounded-full", {
  variants: {
    variant: {
      default: "bg-brand-solid",
      neutral: "bg-fg-muted",
      warning: "bg-warning-solid",
      error: "bg-error-solid",
      success: "bg-success-solid",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

interface ProgressBarProps
  extends React.HTMLProps<HTMLDivElement>,
    VariantProps<typeof progressBarVariants> {
  value?: number
  max?: number
  showAnimation?: boolean
  label?: string
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value = 0,
      max = 100,
      label,
      showAnimation = false,
      variant,
      className,
      ...props
    }: ProgressBarProps,
    forwardedRef,
  ) => {
    const safeValue = Math.min(max, Math.max(value, 0))
    return (
      <div
        ref={forwardedRef}
        className={cn("flex w-full items-center", className)}
        role="progressbar"
        aria-label="Progress bar"
        aria-valuenow={value}
        aria-valuemax={max}
        data-slot="progress-bar"
        {...props}
      >
        <div className="relative flex h-2 w-full items-center rounded-full bg-surface-strong">
          <div
            className={cn(
              progressBarVariants({ variant }),
              showAnimation &&
                "transform-gpu transition-all duration-slow ease-standard motion-reduce:transition-none",
            )}
            style={{
              width: max ? `${(safeValue / max) * 100}%` : `${safeValue}%`,
            }}
          />
        </div>
        {label ? (
          <span
            className={cn(
              // base
              "ml-2 whitespace-nowrap type-label",
              // text color
              "text-fg",
            )}
          >
            {label}
          </span>
        ) : null}
      </div>
    )
  },
)

ProgressBar.displayName = "ProgressBar"

export { ProgressBar, progressBarVariants, type ProgressBarProps }
