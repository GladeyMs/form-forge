import { describe, it, expect } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { useForm } from "../hooks/useForm"
import { z } from "zod"

describe("useForm", () => {
  const schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email"),
    age: z.number().min(18, "Must be 18 or older"),
  })

  const initialValues = {
    name: "",
    email: "",
    age: 0,
  }

  it("should initialize with initial values", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    expect(result.current.values).toEqual(initialValues)
    expect(result.current.errors).toEqual({})
    expect(result.current.isDirty).toBe(false)
  })

  it("should handle value changes", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    act(() => {
      result.current.handleChange("name", "John")
    })

    expect(result.current.values.name).toBe("John")
    expect(result.current.isDirty).toBe(true)
  })

  it("should validate on submit", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    act(() => {
      result.current.handleSubmit(() => {})
    })

    expect(result.current.errors.name).toBe(
      "Name must be at least 2 characters"
    )
    expect(result.current.errors.email).toBe("Invalid email")
    expect(result.current.errors.age).toBe("Must be 18 or older")
  })

  it("should validate field individually", async () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    act(() => {
      result.current.handleChange("email", "invalid")
    })

    await act(async () => {
      await result.current.validateField!("email")
    })

    expect(result.current.errors.email).toBe("Invalid email")
    expect(result.current.errors.name).toBeUndefined()
  })

  it("should clear field error", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    act(() => {
      result.current.handleSubmit(() => {})
    })

    expect(result.current.errors.email).toBeDefined()

    act(() => {
      result.current.clearFieldError!("email")
    })

    expect(result.current.errors.email).toBeUndefined()
  })

  it("should track touched fields", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    expect(result.current.touchedFields?.has("name")).toBe(false)

    act(() => {
      result.current.markFieldTouched!("name")
    })

    expect(result.current.touchedFields?.has("name")).toBe(true)
  })

  it("should reset form", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    act(() => {
      result.current.handleChange("name", "John")
      result.current.handleChange("email", "john@example.com")
    })

    expect(result.current.values.name).toBe("John")
    expect(result.current.isDirty).toBe(true)

    act(() => {
      result.current.handleReset()
    })

    expect(result.current.values).toEqual(initialValues)
    expect(result.current.isDirty).toBe(false)
    expect(result.current.errors).toEqual({})
  })

  it("should set values programmatically", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    const newValues = {
      name: "Jane",
      email: "jane@example.com",
      age: 25,
    }

    act(() => {
      result.current.setValues(newValues)
    })

    expect(result.current.values).toEqual(newValues)
  })

  it("should handle successful validation", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))
    let submitted = false

    const validValues = {
      name: "John Doe",
      email: "john@example.com",
      age: 25,
    }

    act(() => {
      result.current.setValues!(validValues)
    })

    act(() => {
      result.current.handleSubmit(() => {
        submitted = true
      })
    })

    expect(submitted).toBe(true)
    expect(result.current.errors).toEqual({})
  })

  it("should validate async", async () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    act(() => {
      result.current.handleChange("email", "test@example.com")
    })

    await act(async () => {
      await result.current.validateAsync!("email", async (value) => {
        // Simulate API call - return string for error or true for valid
        if (value === "taken@example.com") {
          return "Email already taken"
        }
        return true
      })
    })

    expect(result.current.errors.email).toBeUndefined()

    act(() => {
      result.current.handleChange("email", "taken@example.com")
    })

    await act(async () => {
      await result.current.validateAsync!("email", async (value) => {
        if (value === "taken@example.com") {
          return "Email already taken"
        }
        return true
      })
    })

    expect(result.current.errors.email).toBe("Email already taken")
  })
})
