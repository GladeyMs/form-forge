import React from "react"
import type { ReactNode, CSSProperties } from "react"
import GridRow, { GridCol } from "../Grid"

export interface FormProps {
  form: FormState[]
  className?: string
  style?: CSSProperties
}

export interface FormItems {
  item: boolean
  xs: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
  hide?: boolean
  itemnode: ReactNode
}

export interface FormSections {
  item?: boolean
  xs?: number
  container?: boolean
  spacing?: number | string
  hide?: boolean
  columns?: number
  items: FormItems[]
  style?: CSSProperties
  line?: boolean
  title?: string
  className?: string
}

export interface FormState {
  section: FormSections
}

export const Form: React.FC<FormProps> = ({
  form,
  className = "",
  style = {},
}) => {
  return (
    <div className={`form-container ${className}`} style={style}>
      {form.map((formState, sectionIndex) => {
        const { section } = formState

        // Skip if section is hidden
        if (section.hide) return null

        return (
          <div key={sectionIndex} className="form-section">
            {/* Section Title */}
            {section.title && (
              <div
                className="form-section-title"
                style={{ marginBottom: "1rem" }}
              >
                <h3>{section.title}</h3>
                {section.line && (
                  <hr
                    style={{
                      border: "none",
                      borderTop: "1px solid #e0e0e0",
                      margin: "0.5rem 0",
                    }}
                  />
                )}
              </div>
            )}

            {/* Section Content */}
            {section.container ? (
              <GridRow
                columns={section.columns || 12}
                gap={section.spacing || "1rem"}
                style={section.style}
                className={section.className}
              >
                {section.items.map((item, itemIndex) => {
                  // Skip if item is hidden
                  if (item.hide) return null

                  return (
                    <GridCol
                      key={itemIndex}
                      span={12}
                      responsive={{
                        xs: item.xs,
                        sm: item.sm,
                        md: item.md,
                        lg: item.lg,
                        xl: item.xl,
                      }}
                    >
                      {item.itemnode}
                    </GridCol>
                  )
                })}
              </GridRow>
            ) : (
              // Non-container section - render items directly
              <div className="form-section-items" style={section.style}>
                {section.items.map((item, itemIndex) => {
                  if (item.hide) return null
                  return (
                    <div key={itemIndex} className="form-item">
                      {item.itemnode}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Form
