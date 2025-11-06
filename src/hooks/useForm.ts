import { useState, useCallback } from "react"
import type { ReactNode } from "react"
import { ZodError, type ZodType } from "zod"
import type { FormState } from "../components/Form"

export type HandleFormChange = (
  key: string,
  value: any,
  index?: number,
  arrName?: any
) => void
export type HandleFormSelect = (key: string, value: any) => void
export type HandleChangeMultiSelect = (key: string, value: any) => void
export type HandleFormAdd = (key: string, value: any) => void
export type HandleFormSubmit = (cb: () => void) => void
export type HandleFormReset = () => void

export interface UseForm<T> {
  handleChange: HandleFormChange
  handleAdd?: HandleFormAdd
  handleSelect: HandleFormSelect
  handleChangeMultiSelect?: HandleChangeMultiSelect
  handleSubmit: HandleFormSubmit
  handleReset?: HandleFormReset
  errors: Record<string, string>
  values: T
  setValues?: React.Dispatch<React.SetStateAction<T>>
  selectedOption?: Record<string, any[]>
  readonly?: boolean
  isValid: boolean
  isDirty: boolean
  validateField?: (fieldName: string) => Promise<boolean>
  validateAsync?: (
    fieldName: string,
    validator: (value: any) => Promise<boolean | string>
  ) => Promise<boolean>
  clearFieldError?: (fieldName: string) => void
  touchedFields?: Set<string>
  markFieldTouched?: (fieldName: string) => void
}

export interface UseFormHook<T> {
  handleChange: HandleFormChange
  handleAdd?: HandleFormAdd
  handleSelect: HandleFormSelect
  handleChangeMultiSelect: HandleChangeMultiSelect
  handleReset: HandleFormReset
  values: T
  setValues: React.Dispatch<React.SetStateAction<T>>
  setErrors: React.Dispatch<Record<string, string>>
  handleSubmit: HandleFormSubmit
  errors: Record<string, string>
  isValid: boolean
  isDirty: boolean
  validate: () => boolean
  validateField: (fieldName: string) => Promise<boolean>
  validateAsync: (
    fieldName: string,
    validator: (value: any) => Promise<boolean | string>
  ) => Promise<boolean>
  clearFieldError: (fieldName: string) => void
  touchedFields: Set<string>
  markFieldTouched: (fieldName: string) => void
}

export type HandleForm<T = any> = (args: UseForm<T>) => FormState[]
export type HandleCustomForm = (args: UseForm<any>) => ReactNode

/**
 * Extract errors from Zod validation error
 */
const extractErrors = (error: ZodError) =>
  error.issues.reduce(
    (accumulator: Record<string, any>, issue) => ({
      ...accumulator,
      [issue.path.join(".")]: issue.message,
    }),
    {}
  )

/**
 * Custom hook for form state management with Zod validation
 * @param initialState - Initial form values
 * @param validateSchema - Zod validation schema
 */
export const useForm = <T extends Record<string, any>>(
  initialState: T,
  validateSchema?: ZodType<T>
): UseFormHook<T> => {
  const [values, setValues] = useState<T>(initialState)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isDirty, setIsDirty] = useState(false)
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set())

  /**
   * Update form values with support for nested arrays
   */
  const updateValues = useCallback(
    (name: string, value: any, index?: number, arrName?: any) => {
      setIsDirty(true)
      setValues((prevInput: T) => {
        // Handle array updates
        if (typeof index === "number" && index >= 0) {
          const newArr = [...(prevInput[name] as any[])]
          newArr[index] = { ...newArr[index], [arrName]: value }
          return { ...prevInput, [name]: newArr }
        }

        // Skip update if value hasn't changed
        if (prevInput[name] === value) {
          return prevInput
        }

        return { ...prevInput, [name]: value }
      })

      // Clear error for the field being updated
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    },
    []
  )

  /**
   * Handle form field changes
   */
  const handleChange = useCallback<HandleFormChange>(
    (key: string, value: any, index?: number, arrName?: any) => {
      updateValues(key, value, index, arrName)
    },
    [updateValues]
  )

  /**
   * Handle multi-select field changes
   */
  const handleChangeMultiSelect = useCallback<HandleChangeMultiSelect>(
    (name, value) => {
      setIsDirty(true)
      setValues((prevInput: T) => {
        const newValue = typeof value === "string" ? value.split(",") : value

        if (prevInput[name] === newValue) {
          return prevInput
        }

        return { ...prevInput, [name]: newValue }
      })

      // Clear error for the field
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    },
    []
  )

  /**
   * Handle select field changes
   */
  const handleSelect = useCallback<HandleFormSelect>(
    (name: string, value: any) => {
      updateValues(name, value)
    },
    [updateValues]
  )

  /**
   * Add or update form values
   */
  const handleAdd = useCallback<HandleFormAdd>((name, value) => {
    setIsDirty(true)
    setValues((prevInput: T) => {
      return { ...prevInput, [name]: value }
    })
  }, [])

  /**
   * Reset form to initial state
   */
  const handleReset = useCallback<HandleFormReset>(() => {
    setValues(initialState)
    setErrors({})
    setIsDirty(false)
    setTouchedFields(new Set())
  }, [initialState])

  /**
   * Mark a field as touched
   */
  const markFieldTouched = useCallback((fieldName: string) => {
    setTouchedFields((prev) => new Set(prev).add(fieldName))
  }, [])

  /**
   * Clear error for a specific field
   */
  const clearFieldError = useCallback((fieldName: string) => {
    setErrors((prev) => {
      const newErrors = { ...prev }
      delete newErrors[fieldName]
      return newErrors
    })
  }, [])

  /**
   * Validate a single field using Zod schema
   */
  const validateField = useCallback(
    async (fieldName: string): Promise<boolean> => {
      if (!validateSchema) {
        clearFieldError(fieldName)
        return true
      }

      try {
        // Check if the schema has a shape property (object schema)
        const schemaShape = (validateSchema as any).shape

        if (schemaShape && schemaShape[fieldName]) {
          // Validate single field
          await schemaShape[fieldName].parseAsync(values[fieldName])
          clearFieldError(fieldName)
          return true
        } else {
          // If field not in schema or schema doesn't have shape, validate entire form
          // and extract error for this field
          try {
            await validateSchema.parseAsync(values)
            clearFieldError(fieldName)
            return true
          } catch (error) {
            if (error instanceof ZodError) {
              const fieldErrors = extractErrors(error)
              if (fieldErrors[fieldName]) {
                setErrors((prev) => ({
                  ...prev,
                  [fieldName]: fieldErrors[fieldName],
                }))
                return false
              }
              clearFieldError(fieldName)
              return true
            }
          }
        }
        return true
      } catch (error) {
        if (error instanceof ZodError) {
          const fieldError = error.issues[0]?.message || "Invalid value"
          setErrors((prev) => ({
            ...prev,
            [fieldName]: fieldError,
          }))
          return false
        }
        return false
      }
    },
    [validateSchema, values, clearFieldError]
  )

  /**
   * Validate a field with a custom async validator
   * @param fieldName - Name of the field to validate
   * @param validator - Async function that returns true if valid, or error message string if invalid
   */
  const validateAsync = useCallback(
    async (
      fieldName: string,
      validator: (value: any) => Promise<boolean | string>
    ): Promise<boolean> => {
      try {
        const result = await validator(values[fieldName])

        if (result === true) {
          clearFieldError(fieldName)
          return true
        } else if (typeof result === "string") {
          setErrors((prev) => ({
            ...prev,
            [fieldName]: result,
          }))
          return false
        }
        return true
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Validation failed"
        setErrors((prev) => ({
          ...prev,
          [fieldName]: errorMessage,
        }))
        return false
      }
    },
    [values, clearFieldError]
  )

  /**
   * Validate form values using Zod schema
   */
  const validate = useCallback((): boolean => {
    if (!validateSchema) {
      setErrors({})
      return true
    }

    try {
      validateSchema.parse(values)
      setErrors({})
      return true
    } catch (error) {
      if (error instanceof ZodError) {
        const validationErrors = extractErrors(error)
        setErrors(validationErrors)
        return false
      }
      return false
    }
  }, [validateSchema, values])

  /**
   * Handle form submission with validation
   */
  const handleSubmit = useCallback<HandleFormSubmit>(
    (cb) => {
      if (validate()) {
        cb()
      }
    },
    [validate]
  )

  // Check if form is valid
  const isValid = Object.keys(errors).length === 0

  return {
    handleChange,
    handleAdd,
    handleSelect,
    handleChangeMultiSelect,
    handleReset,
    values,
    setValues,
    setErrors,
    handleSubmit,
    errors,
    isValid,
    isDirty,
    validate,
    validateField,
    validateAsync,
    clearFieldError,
    touchedFields,
    markFieldTouched,
  }
}
