import React, { createContext, useContext } from "react"
import type { ReactNode } from "react"
import type {
  HandleFormChange,
  HandleFormSelect,
  HandleChangeMultiSelect,
  HandleFormAdd,
  HandleFormSubmit,
  HandleFormReset,
} from "../hooks/useForm"

export interface FormContextValue<T = any> {
  values: T
  errors: Record<string, string>
  handleChange: HandleFormChange
  handleSelect: HandleFormSelect
  handleChangeMultiSelect: HandleChangeMultiSelect
  handleAdd?: HandleFormAdd
  handleSubmit: HandleFormSubmit
  handleReset: HandleFormReset
  setValues: React.Dispatch<React.SetStateAction<T>>
  setErrors: React.Dispatch<Record<string, string>>
  isValid: boolean
  isDirty: boolean
  validate: () => boolean
  validateField?: (fieldName: string) => Promise<boolean>
  validateAsync?: (
    fieldName: string,
    validator: (value: any) => Promise<boolean | string>
  ) => Promise<boolean>
  clearFieldError?: (fieldName: string) => void
  touchedFields?: Set<string>
  markFieldTouched?: (fieldName: string) => void
}

const FormContext = createContext<FormContextValue | null>(null)

export interface FormProviderProps<T = any> {
  children: ReactNode
  value: FormContextValue<T>
}

export const FormProvider = <T extends any = any>({
  children,
  value,
}: FormProviderProps<T>) => {
  return <FormContext.Provider value={value}>{children}</FormContext.Provider>
}

/**
 * Hook to access form context
 * Must be used within a FormProvider
 */
export function useFormContext<T = any>(): FormContextValue<T> {
  const context = useContext(FormContext)

  if (!context) {
    throw new Error(
      "useFormContext must be used within a FormProvider. " +
        "Wrap your component with <FormProvider> or use the FormModule/FormDialog components."
    )
  }

  return context as FormContextValue<T>
}

/**
 * Hook to safely access form context (returns null if not in provider)
 */
export function useSafeFormContext<T = any>(): FormContextValue<T> | null {
  return useContext(FormContext) as FormContextValue<T> | null
}
