# Reactive Form Forge Examples

Quick copy-paste examples to get you started.

## Table of Contents

1. [Basic Form](#basic-form)
2. [With Material-UI](#with-material-ui)
3. [Field-Level Validation](#field-level-validation)
4. [Async Username Check](#async-username-check)
5. [Multi-Step Form](#multi-step-form)
6. [Form with Grid Layout](#form-with-grid-layout)

---

## Basic Form

Simple form with email and password validation:

```tsx
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

function LoginForm() {
  const { values, errors, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    schema
  )

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit((data) => {
          console.log("Login:", data)
          // Make API call here
        })
      }}
    >
      <div>
        <label>Email</label>
        <input
          type="email"
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          value={values.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />
        {errors.password && (
          <span style={{ color: "red" }}>{errors.password}</span>
        )}
      </div>

      <button type="submit">Login</button>
    </form>
  )
}
```

---

## With Material-UI

Beautiful form using Material-UI components:

```tsx
import { TextField, Button, Stack } from "@mui/material"
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

function ContactForm() {
  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    touchedFields,
    markFieldTouched,
  } = useForm({ name: "", email: "", message: "" }, schema)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit((data) => console.log("Contact form:", data))
      }}
    >
      <Stack spacing={2}>
        <TextField
          label="Name"
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          onBlur={() => markFieldTouched("name")}
          error={touchedFields.name && !!errors.name}
          helperText={touchedFields.name && errors.name}
          fullWidth
        />

        <TextField
          label="Email"
          type="email"
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          onBlur={() => markFieldTouched("email")}
          error={touchedFields.email && !!errors.email}
          helperText={touchedFields.email && errors.email}
          fullWidth
        />

        <TextField
          label="Message"
          multiline
          rows={4}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => markFieldTouched("message")}
          error={touchedFields.message && !!errors.message}
          helperText={touchedFields.message && errors.message}
          fullWidth
        />

        <Button type="submit" variant="contained" size="large">
          Send Message
        </Button>
      </Stack>
    </form>
  )
}
```

---

## Field-Level Validation

Show errors only after the user leaves a field:

```tsx
import { useForm } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email"),
})

function SignupForm() {
  const {
    values,
    errors,
    handleChange,
    validateField,
    touchedFields,
    markFieldTouched,
  } = useForm({ username: "", email: "" }, schema)

  const handleBlur = (field: string) => {
    markFieldTouched(field)
    validateField(field) // Validate only this field
  }

  return (
    <form>
      <div>
        <input
          placeholder="Username"
          value={values.username}
          onChange={(e) => handleChange("username", e.target.value)}
          onBlur={() => handleBlur("username")}
        />
        {/* Show error only if field was touched */}
        {touchedFields.username && errors.username && (
          <span style={{ color: "red" }}>{errors.username}</span>
        )}
      </div>

      <div>
        <input
          type="email"
          placeholder="Email"
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          onBlur={() => handleBlur("email")}
        />
        {touchedFields.email && errors.email && (
          <span style={{ color: "red" }}>{errors.email}</span>
        )}
      </div>

      <button type="submit">Sign Up</button>
    </form>
  )
}
```

---

## Async Username Check

Real-time username availability checking:

```tsx
import { useForm, useDebounce } from "reactive-form-forge"
import { z } from "zod"
import { useEffect, useState } from "react"

const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
})

function UsernameForm() {
  const { values, errors, handleChange, validateAsync } = useForm(
    { username: "" },
    schema
  )
  const [checking, setChecking] = useState(false)

  // Debounce the username value
  const debouncedUsername = useDebounce(values.username, 500)

  useEffect(() => {
    if (debouncedUsername && debouncedUsername.length >= 3) {
      setChecking(true)

      validateAsync("username", async (username) => {
        // Simulate API call
        const response = await fetch(
          `https://api.example.com/check-username?q=${username}`
        )
        const { available } = await response.json()

        setChecking(false)

        return available
          ? { isValid: true }
          : { isValid: false, error: "Username is already taken" }
      })
    }
  }, [debouncedUsername])

  return (
    <div>
      <input
        placeholder="Choose a username"
        value={values.username}
        onChange={(e) => handleChange("username", e.target.value)}
      />
      {checking && <span>Checking availability...</span>}
      {!checking && errors.username && (
        <span style={{ color: "red" }}>{errors.username}</span>
      )}
      {!checking && !errors.username && values.username && (
        <span style={{ color: "green" }}>✓ Username available</span>
      )}
    </div>
  )
}
```

---

## Multi-Step Form

Use Form Context to share state across steps:

```tsx
import { FormProvider, useFormContext } from "reactive-form-forge"
import { useForm } from "reactive-form-forge"
import { z } from "zod"
import { useState } from "react"

const schema = z.object({
  // Step 1
  email: z.string().email(),
  password: z.string().min(8),
  // Step 2
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  // Step 3
  bio: z.string().max(500),
})

function Step1() {
  const { values, errors, handleChange, touchedFields, markFieldTouched } =
    useFormContext()

  return (
    <div>
      <h2>Account Details</h2>
      <input
        type="email"
        placeholder="Email"
        value={values.email}
        onChange={(e) => handleChange("email", e.target.value)}
        onBlur={() => markFieldTouched("email")}
      />
      {touchedFields.email && errors.email && <span>{errors.email}</span>}

      <input
        type="password"
        placeholder="Password"
        value={values.password}
        onChange={(e) => handleChange("password", e.target.value)}
        onBlur={() => markFieldTouched("password")}
      />
      {touchedFields.password && errors.password && (
        <span>{errors.password}</span>
      )}
    </div>
  )
}

function Step2() {
  const { values, errors, handleChange } = useFormContext()

  return (
    <div>
      <h2>Personal Information</h2>
      <input
        placeholder="First Name"
        value={values.firstName}
        onChange={(e) => handleChange("firstName", e.target.value)}
      />
      {errors.firstName && <span>{errors.firstName}</span>}

      <input
        placeholder="Last Name"
        value={values.lastName}
        onChange={(e) => handleChange("lastName", e.target.value)}
      />
      {errors.lastName && <span>{errors.lastName}</span>}
    </div>
  )
}

function Step3() {
  const { values, errors, handleChange } = useFormContext()

  return (
    <div>
      <h2>About You</h2>
      <textarea
        placeholder="Tell us about yourself"
        value={values.bio}
        onChange={(e) => handleChange("bio", e.target.value)}
        rows={4}
      />
      {errors.bio && <span>{errors.bio}</span>}
    </div>
  )
}

function MultiStepForm() {
  const [step, setStep] = useState(1)
  const form = useForm(
    {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      bio: "",
    },
    schema
  )

  const nextStep = () => setStep((s) => Math.min(s + 1, 3))
  const prevStep = () => setStep((s) => Math.max(s - 1, 1))

  const handleSubmit = () => {
    form.handleSubmit((data) => {
      console.log("Form submitted:", data)
      // Make API call
    })
  }

  return (
    <FormProvider value={form}>
      <div>
        <div>Step {step} of 3</div>

        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}

        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          <button onClick={prevStep} disabled={step === 1}>
            Previous
          </button>
          {step < 3 ? (
            <button onClick={nextStep}>Next</button>
          ) : (
            <button onClick={handleSubmit}>Submit</button>
          )}
        </div>
      </div>
    </FormProvider>
  )
}
```

---

## Form with Grid Layout

Responsive form using the built-in grid system:

```tsx
import { useForm, GridRow, GridCol } from "reactive-form-forge"
import { z } from "zod"

const schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Invalid phone"),
  address: z.string().min(1, "Required"),
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  zipCode: z.string().min(5, "Invalid ZIP"),
})

function ResponsiveForm() {
  const { values, errors, handleChange, handleSubmit } = useForm(
    {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
    },
    schema
  )

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit((data) => console.log(data))
      }}
    >
      <GridRow columns={12} gap="1rem">
        {/* First Name - Half width on desktop, full on mobile */}
        <GridCol span={6} responsive={{ xs: 12, md: 6 }}>
          <input
            placeholder="First Name"
            value={values.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
          />
          {errors.firstName && <span>{errors.firstName}</span>}
        </GridCol>

        {/* Last Name - Half width on desktop, full on mobile */}
        <GridCol span={6} responsive={{ xs: 12, md: 6 }}>
          <input
            placeholder="Last Name"
            value={values.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
          />
          {errors.lastName && <span>{errors.lastName}</span>}
        </GridCol>

        {/* Email - Half width */}
        <GridCol span={6} responsive={{ xs: 12, md: 6 }}>
          <input
            type="email"
            placeholder="Email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
          {errors.email && <span>{errors.email}</span>}
        </GridCol>

        {/* Phone - Half width */}
        <GridCol span={6} responsive={{ xs: 12, md: 6 }}>
          <input
            type="tel"
            placeholder="Phone"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
          {errors.phone && <span>{errors.phone}</span>}
        </GridCol>

        {/* Address - Full width */}
        <GridCol span={12}>
          <input
            placeholder="Address"
            value={values.address}
            onChange={(e) => handleChange("address", e.target.value)}
          />
          {errors.address && <span>{errors.address}</span>}
        </GridCol>

        {/* City - One third */}
        <GridCol span={4} responsive={{ xs: 12, md: 4 }}>
          <input
            placeholder="City"
            value={values.city}
            onChange={(e) => handleChange("city", e.target.value)}
          />
          {errors.city && <span>{errors.city}</span>}
        </GridCol>

        {/* State - One third */}
        <GridCol span={4} responsive={{ xs: 12, md: 4 }}>
          <input
            placeholder="State"
            value={values.state}
            onChange={(e) => handleChange("state", e.target.value)}
          />
          {errors.state && <span>{errors.state}</span>}
        </GridCol>

        {/* ZIP - One third */}
        <GridCol span={4} responsive={{ xs: 12, md: 4 }}>
          <input
            placeholder="ZIP Code"
            value={values.zipCode}
            onChange={(e) => handleChange("zipCode", e.target.value)}
          />
          {errors.zipCode && <span>{errors.zipCode}</span>}
        </GridCol>
      </GridRow>

      <button type="submit" style={{ marginTop: "1rem" }}>
        Submit
      </button>
    </form>
  )
}
```

---

## Need More Examples?

Check out the [README](./README.md) for more advanced patterns including:

- Conditional validation
- Pre-built validators
- FormModule and FormDialog components
- Best practices

Have a specific use case? [Open an issue](https://github.com/GladeyMs/reactive-form-forge/issues) and we'll add an example!
