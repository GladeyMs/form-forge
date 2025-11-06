# Reactive Form Forge 🔥

A flexible, type-safe form library for React with responsive grid system and Zod validation.

## Features

- ✅ **Type-Safe**: Full TypeScript support with proper type inference
- ✅ **Zod Validation**: Modern schema-based validation with runtime type checking
- ✅ **Field-Level Validation**: Real-time validation as users type or on blur
- ✅ **Async Validation**: Support for API-based validation (check username availability, etc.)
- ✅ **Form Context**: Access form state anywhere without prop drilling
- ✅ **Responsive Grid**: Built-in responsive grid system (xs, sm, md, lg, xl, xxl)
- ✅ **Form State Management**: Comprehensive hooks with validation
- ✅ **Dialog Forms**: Pre-built form dialog component
- ✅ **UI Agnostic**: Works with any UI library (Material-UI, Ant Design, Chakra, Shadcn, etc.)
- ✅ **Zero UI Dependencies**: Bring your own components
- ✅ **Performance Optimized**: No dynamic style injection, proper memoization
- ✅ **Tree-Shakeable**: Only bundle what you use

## Installation

```bash
npm install reactive-form-forge zod react react-dom
# or
yarn add reactive-form-forge zod react react-dom
# or
bun add reactive-form-forge zod react react-dom
```

**Peer Dependencies:**

- `react` >= 18.0.0
- `react-dom` >= 18.0.0
- `zod` >= 3.0.0

## What's Included

```tsx
// Core Hooks
import { useForm, useDebounce } from "reactive-form-forge"

// Form Context
import {
  FormProvider,
  useFormContext,
  useSafeFormContext,
} from "reactive-form-forge"

// Components
import { Form, FormModule, FormDialog } from "reactive-form-forge"

// Grid System
import { GridRow, GridCol } from "reactive-form-forge"

// Utilities
import { validators, patterns } from "reactive-form-forge"
```

**Pre-built Validators:**

- `validators.email` - Email validation
- `validators.password` - Password validation (min 8 chars)
- `validators.strongPassword` - Strong password (uppercase, lowercase, number, special char)
- `validators.phone` - Phone number validation
- `validators.age` - Age validation (min 0, max 150)

**Schema Patterns:**

- `patterns.userRegistration` - User signup form
- `patterns.userLogin` - Login form
- `patterns.contactForm` - Contact form
- `patterns.address` - Address form

## Quick Start

### Basic Form with useForm Hook

```tsx
import { useForm, Form, GridRow, GridCol } from "reactive-form-forge"
import { z } from "zod"

// Define your validation schema
const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  age: z.number().min(18, "Must be 18 or older"),
})

type FormValues = z.infer<typeof schema>

function MyForm() {
  const { handleChange, handleSubmit, values, errors } = useForm<FormValues>(
    { email: "", password: "", age: 0 },
    schema
  )

  const form = [
    {
      section: {
        title: "User Information",
        container: true,
        columns: 12,
        items: [
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div>
                <input
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="Email"
                />
                {errors.email && <span>{errors.email}</span>}
              </div>
            ),
          },
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div>
                <input
                  type="password"
                  value={values.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  placeholder="Password"
                />
                {errors.password && <span>{errors.password}</span>}
              </div>
            ),
          },
        ],
      },
    },
  ]

  return (
    <Form
      form={form}
      onSubmit={() => handleSubmit(() => console.log("Submitted:", values))}
    />
  )
}
```

### Using Form Context

Access form state anywhere in your component tree without prop drilling:

```tsx
import { FormProvider, useFormContext } from "reactive-form-forge"
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email"),
})

// Nested component that needs form state
function FormField({ name, label, type = "text" }) {
  const { values, errors, handleChange, touchedFields } = useFormContext()

  return (
    <div>
      <label>{label}</label>
      <input
        type={type}
        value={values[name] || ""}
        onChange={(e) => handleChange(name, e.target.value)}
      />
      {touchedFields[name] && errors[name] && <span>{errors[name]}</span>}
    </div>
  )
}

function MyForm() {
  const form = useForm({ username: "", email: "" }, schema)

  return (
    <FormProvider value={form}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit(() => console.log("Valid!", form.values))
        }}
      >
        <FormField name="username" label="Username" />
        <FormField name="email" label="Email" type="email" />
        <button type="submit">Submit</button>
      </form>
    </FormProvider>
  )
}
```

### Field-Level Validation

Validate individual fields as users type or on blur:

```tsx
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

function MyForm() {
  const {
    values,
    errors,
    handleChange,
    validateField,
    touchedFields,
    markFieldTouched,
  } = useForm({ email: "", password: "" }, schema)

  const handleBlur = (field: string) => {
    markFieldTouched(field)
    validateField(field)
  }

  return (
    <form>
      <input
        type="email"
        value={values.email}
        onChange={(e) => handleChange("email", e.target.value)}
        onBlur={() => handleBlur("email")}
      />
      {touchedFields.email && errors.email && <span>{errors.email}</span>}

      <input
        type="password"
        value={values.password}
        onChange={(e) => handleChange("password", e.target.value)}
        onBlur={() => handleBlur("password")}
      />
      {touchedFields.password && errors.password && (
        <span>{errors.password}</span>
      )}
    </form>
  )
}
```

### Async Validation

Validate against APIs (check username availability, validate coupon codes, etc.):

```tsx
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
})

function MyForm() {
  const { values, errors, handleChange, validateAsync } = useForm(
    { username: "" },
    schema
  )

  const checkUsernameAvailability = async (username: string) => {
    // Simulate API call
    const response = await fetch(`/api/check-username?username=${username}`)
    const data = await response.json()

    if (!data.available) {
      return { isValid: false, error: "Username is already taken" }
    }
    return { isValid: true }
  }

  const handleBlur = async () => {
    await validateAsync("username", checkUsernameAvailability)
  }

  return (
    <form>
      <input
        type="text"
        value={values.username}
        onChange={(e) => handleChange("username", e.target.value)}
        onBlur={handleBlur}
      />
      {errors.username && <span>{errors.username}</span>}
    </form>
  )
}
```

### Using FormModule

FormModule provides a pre-built form with submit and reset buttons:

```tsx
import { FormModule } from "reactive-form-forge"
import { z } from "zod"
import { useRef } from "react"

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
})

function MyFormModule() {
  const formRef = useRef(null)

  const handleForm = ({ handleChange, values, errors }) => [
    {
      section: {
        container: true,
        items: [
          {
            item: true,
            xs: 12,
            itemnode: (
              <input
                value={values.name || ""}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Name"
              />
            ),
          },
        ],
      },
    },
  ]

  return (
    <FormModule
      ref={formRef}
      handleForm={handleForm}
      validate={schema}
      initialValues={{ name: "", email: "" }}
      onSubmit={(data) => console.log("Submitted:", data)}
    />
  )
}
```

### Using FormDialog

```tsx
import { FormDialog } from "reactive-form-forge"
import { z } from "zod"
import { useRef } from "react"

const schema = z.object({
  username: z.string().min(3),
  bio: z.string().max(500),
})

function MyFormDialog() {
  const dialogRef = useRef(null)

  const handleForm = ({ handleChange, values, errors }) => [
    {
      section: {
        container: true,
        items: [
          {
            item: true,
            xs: 12,
            itemnode: (
              <input
                value={values.username || ""}
                onChange={(e) => handleChange("username", e.target.value)}
                placeholder="Username"
              />
            ),
          },
        ],
      },
    },
  ]

  return (
    <>
      <button
        onClick={() =>
          dialogRef.current?.open(
            {
              title: "Edit Profile",
              showSubmitButton: true,
            },
            { username: "john_doe", bio: "Hello world" }
          )
        }
      >
        Open Dialog
      </button>

      <FormDialog
        ref={dialogRef}
        handleForm={handleForm}
        validate={schema}
        onSubmit={(data) => {
          console.log("Submitted:", data)
          dialogRef.current?.close()
        }}
      />
    </>
  )
}
```

## Integration with UI Libraries

Reactive Form Forge is UI-agnostic and works seamlessly with any UI library:

### With Material-UI

```tsx
import { TextField, Button } from "@mui/material"
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Too short"),
})

function MaterialForm() {
  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    touchedFields,
    markFieldTouched,
  } = useForm({ email: "", password: "" }, schema)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit((data) => console.log(data))
      }}
    >
      <TextField
        label="Email"
        value={values.email}
        onChange={(e) => handleChange("email", e.target.value)}
        onBlur={() => markFieldTouched("email")}
        error={touchedFields.email && !!errors.email}
        helperText={touchedFields.email && errors.email}
        fullWidth
      />
      <TextField
        label="Password"
        type="password"
        value={values.password}
        onChange={(e) => handleChange("password", e.target.value)}
        onBlur={() => markFieldTouched("password")}
        error={touchedFields.password && !!errors.password}
        helperText={touchedFields.password && errors.password}
        fullWidth
      />
      <Button type="submit" variant="contained">
        Submit
      </Button>
    </form>
  )
}
```

### With Ant Design

```tsx
import { Form, Input, Button } from "antd"
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  username: z.string().min(3, "Username too short"),
})

function AntForm() {
  const { values, errors, handleChange, handleSubmit } = useForm(
    { username: "" },
    schema
  )

  return (
    <Form onFinish={() => handleSubmit((data) => console.log(data))}>
      <Form.Item
        label="Username"
        validateStatus={errors.username ? "error" : ""}
        help={errors.username}
      >
        <Input
          value={values.username}
          onChange={(e) => handleChange("username", e.target.value)}
        />
      </Form.Item>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form>
  )
}
```

### With Chakra UI

```tsx
import {
  Input,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
} from "@chakra-ui/react"
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(1, "Name is required"),
})

function ChakraForm() {
  const { values, errors, handleChange, handleSubmit } = useForm(
    { name: "" },
    schema
  )

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit((data) => console.log(data))
      }}
    >
      <FormControl isInvalid={!!errors.name}>
        <FormLabel>Name</FormLabel>
        <Input
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        <FormErrorMessage>{errors.name}</FormErrorMessage>
      </FormControl>
      <Button type="submit">Submit</Button>
    </form>
  )
}
```

## API Reference

### useForm Hook

```tsx
const {
  values, // Current form values
  errors, // Validation errors
  handleChange, // Update a field value
  handleSelect, // Handle select/dropdown changes
  handleSubmit, // Submit handler with validation
  handleReset, // Reset form to initial values
  setValues, // Manually set all values
  setErrors, // Manually set errors
  isValid, // Is form valid?
  isDirty, // Has form been modified?
  validateField, // Validate a single field
  validateAsync, // Async validation for a field
  clearFieldError, // Clear error for a field
  touchedFields, // Track which fields have been touched
  markFieldTouched, // Mark a field as touched
} = useForm(initialValues, zodSchema)
```

**Field-Level Validation:**

```tsx
validateField("email") // Validates the email field only
```

**Async Validation:**

```tsx
await validateAsync("username", async (value) => {
  const available = await checkUsernameAPI(value)
  return available
    ? { isValid: true }
    : { isValid: false, error: "Username taken" }
})
```

### Form Context API

**FormProvider**

```tsx
import { FormProvider, useFormContext } from "reactive-form-forge"
;<FormProvider value={formHook}>
  {/* Any nested component can access form state */}
  <YourComponents />
</FormProvider>
```

**useFormContext**

```tsx
// Throws error if used outside FormProvider
const { values, errors, handleChange, ... } = useFormContext()
```

**useSafeFormContext**

```tsx
// Returns null if used outside FormProvider (safe)
const form = useSafeFormContext()
if (form) {
  // Use form state
}
```

### Grid Components

```tsx
<GridRow
  columns={12}
  gap="1rem"
  responsive={{
    xs: 1,
    md: 2,
    lg: 4,
  }}
>
  <GridCol span={6} responsive={{ xs: 12, md: 6 }}>
    Content
  </GridCol>
</GridRow>
```

**Breakpoints:**

- `xs`: < 576px
- `sm`: ≥ 576px
- `md`: ≥ 768px
- `lg`: ≥ 992px
- `xl`: ≥ 1200px
- `xxl`: ≥ 1400px

### Form Component

```tsx
<Form
  form={formArray}
  className="custom-form"
  style={{ padding: "1rem" }}
  onSubmit={handleSubmit}
/>
```

### FormModule & FormDialog

Both components automatically wrap your form with `FormProvider`, so nested components can use `useFormContext()`.

```tsx
<FormModule
  ref={formRef}
  handleForm={handleForm}
  validate={schema}
  initialValues={defaultValues}
  onSubmit={(data) => console.log(data)}
/>
```

## Advanced Examples

### Real-Time Username Validation

```tsx
import { useForm, useDebounce } from "reactive-form-forge"
import { z } from "zod"
import { useEffect } from "react"

const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
})

function SignupForm() {
  const { values, errors, handleChange, validateAsync } = useForm(
    { username: "" },
    schema
  )

  const debouncedUsername = useDebounce(values.username, 500)

  useEffect(() => {
    if (debouncedUsername) {
      validateAsync("username", async (username) => {
        const response = await fetch(`/api/check-username?q=${username}`)
        const { available } = await response.json()

        return available
          ? { isValid: true }
          : { isValid: false, error: "Username is already taken" }
      })
    }
  }, [debouncedUsername])

  return (
    <div>
      <input
        value={values.username}
        onChange={(e) => handleChange("username", e.target.value)}
        placeholder="Choose a username"
      />
      {errors.username && <span className="error">{errors.username}</span>}
    </div>
  )
}
```

### Multi-Step Form with Context

```tsx
import { FormProvider, useFormContext } from "reactive-form-forge"
import { useForm } from "reactive-form-forge"
import { z } from "zod"
import { useState } from "react"

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1),
  bio: z.string().max(500),
})

function Step1() {
  const { values, errors, handleChange } = useFormContext()

  return (
    <div>
      <input
        type="email"
        value={values.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />
      {errors.email && <span>{errors.email}</span>}
    </div>
  )
}

function Step2() {
  const { values, errors, handleChange } = useFormContext()

  return (
    <div>
      <input
        value={values.name}
        onChange={(e) => handleChange("name", e.target.value)}
      />
      {errors.name && <span>{errors.name}</span>}
    </div>
  )
}

function MultiStepForm() {
  const [step, setStep] = useState(1)
  const form = useForm({ email: "", password: "", name: "", bio: "" }, schema)

  return (
    <FormProvider value={form}>
      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}

      <button onClick={() => setStep(step - 1)} disabled={step === 1}>
        Back
      </button>
      <button onClick={() => setStep(step + 1)}>Next</button>
    </FormProvider>
  )
}
```

### Conditional Validation

```tsx
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const createSchema = (requireShipping: boolean) =>
  z.object({
    email: z.string().email(),
    shippingAddress: requireShipping
      ? z.string().min(1, "Shipping address is required")
      : z.string().optional(),
  })

function ConditionalForm() {
  const [needsShipping, setNeedsShipping] = useState(false)
  const { values, errors, handleChange, handleSubmit } = useForm(
    { email: "", shippingAddress: "" },
    createSchema(needsShipping)
  )

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit((data) => console.log(data))
      }}
    >
      <input
        type="email"
        value={values.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={needsShipping}
          onChange={(e) => setNeedsShipping(e.target.checked)}
        />
        Needs Shipping
      </label>

      {needsShipping && (
        <input
          value={values.shippingAddress}
          onChange={(e) => handleChange("shippingAddress", e.target.value)}
          placeholder="Shipping Address"
        />
      )}
      {errors.shippingAddress && <span>{errors.shippingAddress}</span>}

      <button type="submit">Submit</button>
    </form>
  )
}
```

## Best Practices

### ✅ Use Field-Level Validation for Better UX

```tsx
// Show errors only after user touches the field
{
  touchedFields.email && errors.email && <span>{errors.email}</span>
}
```

### ✅ Debounce Async Validation

```tsx
const debouncedValue = useDebounce(values.username, 500)
// Only validate after user stops typing for 500ms
```

### ✅ Use Pre-built Validators

```tsx
import { validators } from "reactive-form-forge"

const schema = z.object({
  email: validators.email,
  password: validators.password,
  age: validators.age,
})
```

### ✅ Separate Schema Logic

```tsx
// schemas/user.schema.ts
export const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

// components/LoginForm.tsx
import { userSchema } from "../schemas/user.schema"
```

### ✅ Type Your Form Values

```tsx
type FormValues = z.infer<typeof schema>

const { values } = useForm<FormValues>(initialValues, schema)
// Now `values` is fully typed!
```

### ⚠️ Don't Validate on Every Keystroke

```tsx
// ❌ Bad: Validates on every keystroke
onChange={(e) => {
  handleChange("email", e.target.value)
  validateField("email") // Too aggressive
}}

// ✅ Good: Validate on blur
onBlur={() => validateField("email")}
```

## Testing

Reactive Form Forge includes a comprehensive test suite using Vitest and React Testing Library.

```bash
# Run tests
bun run test

# Run tests in watch mode
bun run test:watch

# Run with coverage
bun run test:coverage
```

**Test Coverage:**

- ✅ useForm hook (10 tests)
- ✅ Field-level validation
- ✅ Async validation
- ✅ Form state management

See [src/test/README.md](./src/test/README.md) for details.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history.

## License

MIT © Apisek Boonsawathirun

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run src/index.ts
```

This project was created using `bun init` in bun v1.3.0. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
