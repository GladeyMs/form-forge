import React, { useMemo } from "react"
import type { CSSProperties, ReactNode } from "react"

export interface GridRowProps {
  children: ReactNode
  gap?: number | string
  columns?: number | string
  responsive?: {
    xs?: number | string // < 576px
    sm?: number | string // >= 576px
    md?: number | string // >= 768px
    lg?: number | string // >= 992px
    xl?: number | string // >= 1200px
    xxl?: number | string // >= 1400px
  }
  align?: "start" | "center" | "end" | "stretch"
  justify?:
    | "start"
    | "center"
    | "end"
    | "space-between"
    | "space-around"
    | "space-evenly"
  wrap?: boolean
  className?: string
  style?: CSSProperties
}

const getColumnTemplate = (cols: number | string): string => {
  if (typeof cols === "number") {
    return `repeat(${cols}, 1fr)`
  }
  return cols
}

export const GridRow: React.FC<GridRowProps> = ({
  children,
  gap = "1rem",
  columns = 12,
  responsive,
  align = "stretch",
  justify = "start",
  wrap = true,
  className = "",
  style = {},
}) => {
  // Memoize styles to prevent recalculation
  const gridStyles = useMemo(() => {
    const baseStyles: CSSProperties = {
      display: "grid",
      gridTemplateColumns: getColumnTemplate(columns),
      gap: typeof gap === "number" ? `${gap}px` : gap,
      alignItems: align,
      justifyContent: justify,
      ...style,
    }

    // Add CSS custom properties for responsive grid
    if (responsive) {
      return {
        ...baseStyles,
        gridTemplateColumns: `var(--grid-columns, ${getColumnTemplate(
          columns
        )})`,
        "--grid-xs": responsive.xs
          ? getColumnTemplate(responsive.xs)
          : getColumnTemplate(columns),
        "--grid-sm": responsive.sm
          ? getColumnTemplate(responsive.sm)
          : getColumnTemplate(columns),
        "--grid-md": responsive.md
          ? getColumnTemplate(responsive.md)
          : getColumnTemplate(columns),
        "--grid-lg": responsive.lg
          ? getColumnTemplate(responsive.lg)
          : getColumnTemplate(columns),
        "--grid-xl": responsive.xl
          ? getColumnTemplate(responsive.xl)
          : getColumnTemplate(columns),
        "--grid-xxl": responsive.xxl
          ? getColumnTemplate(responsive.xxl)
          : getColumnTemplate(columns),
      } as CSSProperties
    }

    return baseStyles
  }, [columns, gap, align, justify, responsive, style])

  // Use data attribute for responsive behavior instead of dynamic classes
  return (
    <div
      className={`grid-row ${className}`}
      style={gridStyles}
      data-responsive={responsive ? "true" : undefined}
    >
      {children}
    </div>
  )
}

export interface GridColProps {
  children: ReactNode
  span?: number | string
  responsive?: {
    xs?: number | string
    sm?: number | string
    md?: number | string
    lg?: number | string
    xl?: number | string
    xxl?: number | string
  }
  className?: string
  style?: CSSProperties
}

const getColSpan = (spanValue: number | string): number | string => {
  return spanValue
}

export const GridCol: React.FC<GridColProps> = ({
  children,
  span = 1,
  responsive,
  className = "",
  style = {},
}) => {
  // Memoize styles to prevent recalculation
  const colStyles = useMemo(() => {
    const baseStyles: CSSProperties = {
      gridColumn: `span ${getColSpan(span)}`,
      ...style,
    }

    // Add CSS custom properties for responsive column spans
    if (responsive) {
      return {
        ...baseStyles,
        gridColumn: `var(--col-span, span ${getColSpan(span)})`,
        "--col-xs": responsive.xs
          ? `span ${getColSpan(responsive.xs)}`
          : `span ${getColSpan(span)}`,
        "--col-sm": responsive.sm
          ? `span ${getColSpan(responsive.sm)}`
          : `span ${getColSpan(span)}`,
        "--col-md": responsive.md
          ? `span ${getColSpan(responsive.md)}`
          : `span ${getColSpan(span)}`,
        "--col-lg": responsive.lg
          ? `span ${getColSpan(responsive.lg)}`
          : `span ${getColSpan(span)}`,
        "--col-xl": responsive.xl
          ? `span ${getColSpan(responsive.xl)}`
          : `span ${getColSpan(span)}`,
        "--col-xxl": responsive.xxl
          ? `span ${getColSpan(responsive.xxl)}`
          : `span ${getColSpan(span)}`,
      } as CSSProperties
    }

    return baseStyles
  }, [span, responsive, style])

  return (
    <div
      className={`grid-col ${className}`}
      style={colStyles}
      data-responsive={responsive ? "true" : undefined}
    >
      {children}
    </div>
  )
}

export default GridRow
