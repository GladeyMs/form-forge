# Tests

This directory contains tests for the Reactive Form Forge library using Vitest and React Testing Library.

## Running Tests

```bash
# Run all tests once
bun run test

# Run tests in watch mode
bun run test:watch

# Run tests with coverage report
bun run test:coverage
```

## Test Coverage

Current test coverage focuses on the core `useForm` hook:

### useForm Hook Tests

- ✅ **Initialization**: Verifies correct initial state
- ✅ **Value Changes**: Tests `handleChange` functionality
- ✅ **Validation**: Tests form validation on submit
- ✅ **Field-Level Validation**: Tests `validateField()` method
- ✅ **Error Clearing**: Tests `clearFieldError()` method
- ✅ **Field Tracking**: Tests `touchedFields` and `markFieldTouched()`
- ✅ **Form Reset**: Tests reset to initial values
- ✅ **Programmatic Updates**: Tests `setValues()`
- ✅ **Successful Submission**: Tests valid form submission
- ✅ **Async Validation**: Tests `validateAsync()` with API simulation

## Test Structure

```
src/test/
├── setup.ts           # Test setup and configuration
└── useForm.test.ts    # useForm hook tests
```

## Writing Tests

### Example Test Pattern

```typescript
import { describe, it, expect } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { useForm } from "../hooks/useForm"
import { z } from "zod"

describe("MyFeature", () => {
  it("should do something", () => {
    const { result } = renderHook(() => useForm(initialValues, schema))

    act(() => {
      result.current.handleChange("field", "value")
    })

    expect(result.current.values.field).toBe("value")
  })
})
```

### Testing Async Operations

```typescript
it("should handle async validation", async () => {
  const { result } = renderHook(() => useForm(initialValues, schema))

  await act(async () => {
    await result.current.validateAsync!("field", async (value) => {
      // Simulate API call
      return value === "valid" ? true : "Error message"
    })
  })

  expect(result.current.errors.field).toBeUndefined()
})
```

## Future Test Coverage

Planned tests to add:

- [ ] Grid component tests (GridRow, GridCol)
- [ ] Form component tests
- [ ] FormModule component tests
- [ ] FormDialog component tests
- [ ] Form Context tests (FormProvider, useFormContext)
- [ ] Validator utility tests
- [ ] Integration tests with UI libraries
- [ ] E2E tests with example forms

## Contributing

When adding new features, please:

1. Write tests for new functionality
2. Ensure all existing tests pass
3. Aim for >80% code coverage
4. Include both positive and negative test cases
5. Test edge cases and error conditions

Run `bun run test:coverage` to check coverage before submitting PRs.
