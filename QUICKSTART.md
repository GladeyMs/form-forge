# Quick Start Guide - Reactive Form Forge

Get up and running with Reactive Form Forge in minutes!

## Installation

```bash
npm install reactive-form-forge zod react
```

## Basic Example

Create your first form in 3 simple steps:

### Step 1: Define Your Schema

```tsx
import { z } from "zod"

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  age: z.number().min(18, "Must be 18+"),
})

type FormValues = z.infer<typeof schema>
```

### Step 2: Use the Hook

```tsx
import { useForm } from "reactive-form-forge"

function MyForm() {
  const { values, errors, handleChange, handleSubmit } = useForm<FormValues>(
    { name: "", email: "", age: 18 },
    schema
  )

  // ...
}
```

### Step 3: Create Your Form

```tsx
const formConfig = [
  {
    section: {
      title: "User Info",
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
                value={values.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
              {errors.name && <span>{errors.name}</span>}
            </div>
          ),
        },
        // More fields...
      ],
    },
  },
]

return <Form form={formConfig} />
```

## Using Pre-built Validators

Reactive Form Forge includes common validators:

```tsx
import { validators, schemaPatterns } from "reactive-form-forge"

// Use individual validators
const mySchema = z.object({
  email: validators.email,
  password: validators.strongPassword,
  age: validators.age,
})

// Or use complete patterns
const loginSchema = schemaPatterns.userLogin
```

## FormModule for Quick Forms

For forms with submit buttons included:

```tsx
import { FormModule } from "reactive-form-forge"
;<FormModule
  handleForm={({ handleChange, values, errors }) => [
    // Your form config
  ]}
  validate={schema}
  initialValues={{ name: "", email: "" }}
  onSubmit={(data) => console.log(data)}
  submitButtonText="Save"
/>
```

## Responsive Grid

Create responsive layouts easily:

```tsx
import { GridRow, GridCol } from "reactive-form-forge"
;<GridRow
  columns={12}
  gap="1rem"
  responsive={{
    xs: 1, // 1 column on mobile
    md: 2, // 2 columns on tablet
    lg: 3, // 3 columns on desktop
  }}
>
  <GridCol span={4} responsive={{ xs: 12, md: 6, lg: 4 }}>
    Content
  </GridCol>
</GridRow>
```

## FormDialog for Modals

Create form dialogs with one component:

```tsx
import { FormDialog } from "reactive-form-forge"
import { useRef } from "react"

function MyComponent() {
  const dialogRef = useRef(null)

  return (
    <>
      <button
        onClick={() =>
          dialogRef.current?.open({ title: "Edit Profile" }, { name: "John" })
        }
      >
        Open
      </button>

      <FormDialog
        ref={dialogRef}
        handleForm={handleForm}
        validate={schema}
        onSubmit={(data) => console.log(data)}
      />
    </>
  )
}
```

## Common Patterns

### Nested Form Values

```tsx
handleChange("address.city", "New York")
handleChange("items", newArray, index, "name")
```

### Multi-Select Fields

```tsx
const { handleChangeMultiSelect } = useForm(initialValues, schema)

handleChangeMultiSelect("tags", ["react", "typescript"])
```

### Form Reset

```tsx
const { handleReset } = useForm(initialValues, schema)

<button onClick={handleReset}>Reset</button>
```

### Checking Validation

```tsx
const { isValid, isDirty, validate } = useForm(initialValues, schema)

if (validate()) {
  // Form is valid
}
```

## TypeScript Tips

Reactive Form Forge is fully typed. Use type inference:

```tsx
type FormValues = z.infer<typeof schema>

const { values } = useForm<FormValues>(initialValues, schema)
// values is fully typed!
```

## Next Steps

- Check out the [full documentation](README.md)
- See [examples](examples/)
- Read the [API reference](README.md#api-reference)
- View [contributing guidelines](CONTRIBUTING.md)

## Common Issues

**Issue**: TypeScript errors with event handlers
**Solution**: Make sure your tsconfig includes `"lib": ["DOM", "DOM.Iterable"]`

**Issue**: Validation not working
**Solution**: Make sure you're passing a Zod schema to the `validate` prop

**Issue**: Grid not responsive
**Solution**: Check that you're using the `responsive` prop with breakpoint values

## Getting Help

- Open an issue on GitHub
- Check existing issues for solutions
- Read the full documentation

Happy form building! 🔥
