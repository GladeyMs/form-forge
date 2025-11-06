import React, { forwardRef, useImperativeHandle } from "react"
import type { ReactNode, CSSProperties } from "react"
import type { ZodType } from "zod"
import { Form as FormComponent } from "../../components/Form"
import { useForm } from "../../hooks/useForm"
import type { HandleForm } from "../../hooks/useForm"
import { FormProvider } from "../../contexts/FormContext"

export interface FormModuleProps<T = any> {
  handleForm: HandleForm<T>
  validate?: ZodType<T>
  formStyle?: CSSProperties
  className?: string
  children?: ReactNode
  onSubmit?: (data: T) => void
  submitButtonText?: string
  submitButtonStyle?: CSSProperties
  submitButtonClassName?: string
  onReset?: () => void
  resetButtonText?: string
  resetButtonStyle?: CSSProperties
  resetButtonClassName?: string
  initialValues?: T
  showButtons?: boolean
}

export interface FormModuleRef<T = any> {
  setValues: (data: T) => void
  getValues: () => T
  reset: () => void
  validate: () => boolean
  setErrors: (errors: Record<string, string>) => void
}

const FormModule = forwardRef<FormModuleRef, FormModuleProps>(
  (
    {
      handleForm,
      validate,
      formStyle,
      className = "",
      onSubmit,
      submitButtonText = "Submit",
      submitButtonStyle = {},
      submitButtonClassName = "",
      onReset,
      resetButtonText = "Reset",
      resetButtonStyle = {},
      resetButtonClassName = "",
      initialValues = {} as any,
      showButtons = true,
      children,
    },
    ref
  ) => {
    const formHook = useForm(initialValues, validate)

    const {
      handleChange,
      handleSelect,
      values,
      errors,
      handleChangeMultiSelect,
      handleSubmit,
      handleReset,
      setValues,
      setErrors,
      validate: validateForm,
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
      isValid,
      isDirty,
    })

    useImperativeHandle(ref, () => ({
      setValues: (data: any) => setValues(data),
      getValues: () => values,
      reset: handleReset,
      validate: validateForm,
      setErrors: (errors: Record<string, string>) => setErrors(errors),
    }))

    return (
      <FormProvider value={formHook}>
        <div className={`form-module ${className}`}>
          <FormComponent form={form} style={formStyle} />

          {showButtons && (
            <div
              className="form-module-actions"
              style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}
            >
              {submitButtonText && onSubmit && (
                <button
                  type="button"
                  className={`form-submit-button ${submitButtonClassName}`}
                  onClick={() => handleSubmit(() => onSubmit(values))}
                  style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "1rem",
                    fontWeight: 500,
                    transition: "background-color 0.2s",
                    ...submitButtonStyle,
                  }}
                >
                  {submitButtonText}
                </button>
              )}

              {resetButtonText && (
                <button
                  type="button"
                  className={`form-reset-button ${resetButtonClassName}`}
                  onClick={() => {
                    handleReset()
                    if (onReset) onReset()
                  }}
                  style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "1rem",
                    fontWeight: 500,
                    transition: "background-color 0.2s",
                    ...resetButtonStyle,
                  }}
                >
                  {resetButtonText}
                </button>
              )}
            </div>
          )}

          {children}
        </div>
      </FormProvider>
    )
  }
)

FormModule.displayName = "FormModule"
export default FormModule
