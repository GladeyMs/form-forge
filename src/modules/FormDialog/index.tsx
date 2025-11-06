import React, { forwardRef, useImperativeHandle, useState } from "react"
import type { ReactNode, CSSProperties } from "react"
import type { ZodType } from "zod"
import { Form } from "../../components/Form"
import { useForm } from "../../hooks/useForm"
import type { HandleForm } from "../../hooks/useForm"
import { FormProvider } from "../../contexts/FormContext"

export interface FormDialogConfig {
  title?: ReactNode
  showCloseButton?: boolean
  showCancelButton?: boolean
  showSubmitButton?: boolean
  maxWidth?: string | number
  readonly?: boolean
  customButtons?: Array<{
    label: string
    variant?: "primary" | "secondary" | "danger"
    action: (values: any) => void
  }>
}

export interface FormDialogProps<T = any> {
  onSubmit?: (data: T, actionType?: string) => void
  onClose?: () => void
  handleForm: HandleForm<T>
  validate?: ZodType<T>
  formStyle?: CSSProperties
  dialogStyle?: CSSProperties
  overlayStyle?: CSSProperties
  closeOnBackdropClick?: boolean
  fullScreen?: boolean
  dialogName?: string
  children?: ReactNode
  submitButtonText?: string
  cancelButtonText?: string
}

export interface FormDialogRef<T = any> {
  open: (config: FormDialogConfig, initialValues?: T) => void
  close: () => void
  setValues: (data: T) => void
  getValues: () => T
}

const FormDialog = forwardRef<FormDialogRef, FormDialogProps>(
  (
    {
      onSubmit,
      onClose,
      handleForm,
      validate,
      formStyle,
      dialogStyle = {},
      overlayStyle = {},
      closeOnBackdropClick = true,
      fullScreen = false,
      dialogName,
      children,
      submitButtonText = "Submit",
      cancelButtonText = "Cancel",
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false)
    const [config, setConfig] = useState<FormDialogConfig>({
      title: "",
      showCloseButton: true,
      showCancelButton: true,
      showSubmitButton: true,
      readonly: false,
    })

    const formHook = useForm({} as any, validate)

    const {
      handleChange,
      handleSelect,
      values,
      setValues,
      errors,
      handleChangeMultiSelect,
      handleSubmit,
      handleReset,
      setErrors,
      isValid,
      isDirty,
    } = formHook

    const form = handleForm({
      handleChange,
      handleSelect,
      values,
      errors,
      handleChangeMultiSelect,
      handleSubmit,
      handleReset,
      setValues,
      readonly: config.readonly,
      isValid,
      isDirty,
    })

    useImperativeHandle(ref, () => ({
      open(configure: FormDialogConfig, initialValues: any = {}) {
        setValues(initialValues)
        setConfig({ ...config, ...configure })
        setIsOpen(true)
      },
      close() {
        setIsOpen(false)
        setValues({} as any)
        setErrors({})
      },
      setValues: (data: any) => setValues(data),
      getValues: () => values,
    }))

    const handleClose = () => {
      setIsOpen(false)
      setValues({} as any)
      setErrors({})
      if (onClose) onClose()
    }

    const handleBackdropClick = () => {
      if (closeOnBackdropClick) {
        handleClose()
      }
    }

    if (!isOpen) return null

    return (
      <FormProvider value={formHook}>
        <div
          className="form-dialog-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            ...overlayStyle,
          }}
          onClick={handleBackdropClick}
        >
          <div
            className={`form-dialog ${dialogName || ""}`}
            style={{
              backgroundColor: "white",
              borderRadius: "8px",
              padding: "1.5rem",
              maxWidth: fullScreen ? "100%" : config.maxWidth || "600px",
              width: fullScreen ? "100%" : "90%",
              maxHeight: fullScreen ? "100%" : "90vh",
              overflowY: "auto",
              position: "relative",
              ...dialogStyle,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dialog Header */}
            <div
              className="form-dialog-header"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
                borderBottom: "1px solid #e0e0e0",
                paddingBottom: "1rem",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "1.5rem" }}>{config.title}</h2>
              {config.showCloseButton && (
                <button
                  onClick={handleClose}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "1.5rem",
                    cursor: "pointer",
                    color: "#666",
                  }}
                >
                  ×
                </button>
              )}
            </div>

            {/* Dialog Content */}
            <div className="form-dialog-content">
              <Form form={form} style={formStyle} />
            </div>

            {/* Dialog Footer */}
            <div
              className="form-dialog-footer"
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "0.75rem",
                marginTop: "1.5rem",
                paddingTop: "1rem",
                borderTop: "1px solid #e0e0e0",
              }}
            >
              {config.customButtons?.map((button, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => button.action(values)}
                  style={{
                    padding: "0.5rem 1rem",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "1rem",
                    backgroundColor:
                      button.variant === "danger"
                        ? "#dc3545"
                        : button.variant === "secondary"
                        ? "#6c757d"
                        : "#007bff",
                    color: "white",
                  }}
                >
                  {button.label}
                </button>
              ))}

              {config.showCancelButton && (
                <button
                  type="button"
                  onClick={handleClose}
                  style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "1rem",
                  }}
                >
                  {cancelButtonText}
                </button>
              )}

              {config.showSubmitButton && onSubmit && (
                <button
                  type="button"
                  onClick={() => handleSubmit(() => onSubmit(values))}
                  style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "1rem",
                  }}
                >
                  {submitButtonText}
                </button>
              )}
            </div>

            {children}
          </div>
        </div>
      </FormProvider>
    )
  }
)

FormDialog.displayName = "FormDialog"
export default FormDialog
