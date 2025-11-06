# API Documentation

Complete API reference for Reactive Form Forge.

## Table of Contents

- [Hooks](#hooks)
  - [useForm](#useform)
  - [useDebounce](#usedebounce)
- [Components](#components)
  - [Form](#form)
  - [GridRow](#gridrow)
  - [GridCol](#gridcol)
  - [FormModule](#formmodule)
  - [FormDialog](#formdialog)
- [Utilities](#utilities)
  - [Validators](#validators)
  - [Schema Patterns](#schema-patterns)

---

## Hooks

### useForm

Main hook for form state management with Zod validation.

```tsx
const formHook = useForm<T>(initialValues, zodSchema?)
```

**Parameters:**

- `initialValues: T` - Initial form values (required)
- `zodSchema?: ZodSchema<T>` - Zod validation schema (optional)

**Returns:**

```tsx
{
  values: T                           // Current form values
  errors: Record<string, string>      // Validation errors
  isValid: boolean                    // Whether form is valid
  isDirty: boolean                    // Whether form has been modified
  handleChange: (key, value, index?, arrName?) => void
  handleSelect: (key, value) => void
  handleChangeMultiSelect: (key, value) => void
  handleAdd: (key, value) => void
  handleSubmit: (callback) => void    // Validates then calls callback
  handleReset: () => void             // Reset to initial values
  setValues: (values) => void         // Set all values
  setErrors: (errors) => void         // Set errors manually
  validate: () => boolean             // Manually trigger validation
}
```

**Example:**

```tsx
const { values, errors, handleChange, handleSubmit } = useForm(
  { email: "", password: "" },
  z.object({
    email: z.string().email(),
    password: z.string().min(8),
  })
)
```

### useDebounce

Debounce a value with a delay.

```tsx
const debouncedValue = useDebounce(value, delay)
```

**Parameters:**

- `value: string` - Value to debounce
- `delay: number` - Delay in milliseconds

**Returns:** `string` - Debounced value

---

## Components

### Form

Main form component that renders form sections.

```tsx
<Form
  form={formState}
  className?: string
  style?: CSSProperties
/>
```

**Props:**

- `form: FormState[]` - Array of form sections (required)
- `className?: string` - Additional CSS classes
- `style?: CSSProperties` - Inline styles

**FormState Type:**

```tsx
interface FormState {
  section: {
    title?: string // Section title
    line?: boolean // Show divider line
    hide?: boolean // Hide section
    container?: boolean // Use grid container
    columns?: number // Grid columns (default: 12)
    spacing?: number | string // Gap between items
    className?: string // Section CSS class
    style?: CSSProperties // Section styles
    items: FormItems[] // Form items
  }
}

interface FormItems {
  item: boolean // Must be true
  xs: number // Mobile columns (required)
  sm?: number // Small screen columns
  md?: number // Medium screen columns
  lg?: number // Large screen columns
  xl?: number // Extra large columns
  hide?: boolean // Hide item
  itemnode: ReactNode // Item content
}
```

### GridRow

Responsive grid row container.

```tsx
<GridRow
  columns?: number | string
  gap?: number | string
  responsive?: ResponsiveConfig
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly'
  wrap?: boolean
  className?: string
  style?: CSSProperties
>
  {children}
</GridRow>
```

**Props:**

- `columns?: number | string` - Number of columns or template (default: 12)
- `gap?: number | string` - Gap between columns (default: '1rem')
- `responsive?: ResponsiveConfig` - Responsive breakpoint config
- `align?: string` - Vertical alignment (default: 'stretch')
- `justify?: string` - Horizontal alignment (default: 'start')
- `wrap?: boolean` - Enable wrapping (default: true)

**Responsive Config:**

```tsx
{
  xs?: number | string  // < 576px
  sm?: number | string  // >= 576px
  md?: number | string  // >= 768px
  lg?: number | string  // >= 992px
  xl?: number | string  // >= 1200px
  xxl?: number | string // >= 1400px
}
```

### GridCol

Grid column component.

```tsx
<GridCol
  span?: number | string
  responsive?: ResponsiveConfig
  className?: string
  style?: CSSProperties
>
  {children}
</GridCol>
```

**Props:**

- `span?: number | string` - Column span (default: 1)
- `responsive?: ResponsiveConfig` - Responsive column spans

### FormModule

Form component with built-in submit/reset buttons.

```tsx
<FormModule
  handleForm={handleFormFunction}
  validate?: ZodSchema
  initialValues?: T
  onSubmit?: (data: T) => void
  onReset?: () => void
  submitButtonText?: string
  resetButtonText?: string
  submitButtonStyle?: CSSProperties
  resetButtonStyle?: CSSProperties
  showButtons?: boolean
  formStyle?: CSSProperties
  className?: string
/>
```

**Ref Methods:**

```tsx
{
  setValues: (data: T) => void
  getValues: () => T
  reset: () => void
  validate: () => boolean
  setErrors: (errors: Record<string, string>) => void
}
```

### FormDialog

Dialog/modal form component.

```tsx
<FormDialog
  handleForm={handleFormFunction}
  validate?: ZodSchema
  onSubmit?: (data: T) => void
  onClose?: () => void
  closeOnBackdropClick?: boolean
  fullScreen?: boolean
  formStyle?: CSSProperties
  dialogStyle?: CSSProperties
  submitButtonText?: string
  cancelButtonText?: string
/>
```

**Ref Methods:**

```tsx
{
  open: (config: DialogConfig, initialValues?: T) => void
  close: () => void
  setValues: (data: T) => void
  getValues: () => T
}

interface DialogConfig {
  title?: ReactNode
  showCloseButton?: boolean
  showCancelButton?: boolean
  showSubmitButton?: boolean
  maxWidth?: string | number
  readonly?: boolean
  customButtons?: Array<{
    label: string
    variant?: 'primary' | 'secondary' | 'danger'
    action: (values: T) => void
  }>
}
```

---

## Utilities

### Validators

Pre-built Zod validators:

```tsx
import { validators } from "reactive-form-forge"

validators.email // Email validation
validators.url // URL validation
validators.uuid // UUID validation
validators.username // Username (3-20 chars, alphanumeric + _)
validators.password // Password (8+ chars, mixed case, number)
validators.strongPassword // Strong password (12+ chars, special char)
validators.phone // Phone number
validators.positiveNumber // Positive number
validators.age // Age (0-150)
validators.percentage // Percentage (0-100)
validators.futureDate // Date in future
validators.pastDate // Date in past
validators.nonEmptyArray // Non-empty array
```

### Helper Functions

```tsx
// Password confirmation
createPasswordConfirmationSchema()

// Date range
createDateRangeSchema()

// File upload
createFileSchema({
  maxSize?: number      // in bytes (default: 5MB)
  allowedTypes?: string[] // MIME types
})

// Transform empty string to undefined
emptyStringToUndefined

// Transform string to number
stringToNumber
```

### Schema Patterns

Pre-built complete schemas:

```tsx
import { schemaPatterns } from "reactive-form-forge"

schemaPatterns.userRegistration // User signup form
schemaPatterns.userLogin // Login form
schemaPatterns.contactForm // Contact form
schemaPatterns.address // Address form
```

---

## Types

### HandleForm Type

Function that generates form configuration:

```tsx
type HandleForm<T> = (args: UseForm<T>) => FormState[]

// Example
const handleForm: HandleForm<MyFormType> = ({
  handleChange,
  values,
  errors,
}) => [
  // Form sections
]
```

---

## Examples

See the [examples](examples/) directory for complete working examples.
