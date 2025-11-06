# Reactive Form Forge Examples

This directory contains complete, ready-to-use examples demonstrating different patterns and use cases for Reactive Form Forge.

## 📁 Available Examples

### 1. **PropertyLocationExample.tsx** - Complex Multi-Section Form

**Use Case:** Real estate property listing, address forms, complex data entry

**Features Demonstrated:**

- ✅ Multiple form sections (Property Info, Address, Specifications)
- ✅ Responsive grid layout (xs, md breakpoints)
- ✅ Number inputs with validation
- ✅ Select dropdowns
- ✅ Custom action buttons (Back, Save Draft, Continue)
- ✅ Form ref usage (`validate()`, `getValues()`, `setValues()`)
- ✅ LocalStorage draft saving
- ✅ Complex Zod validation (regex for ZIP code)

**Key Patterns:**

```tsx
const formRef = createRef<FormModuleRef<FormValues>>()

// Validate before proceeding
const isValid = formRef.current?.validate()

// Save draft
const values = formRef.current?.getValues()
localStorage.setItem("draft", JSON.stringify(values))

// Load draft
formRef.current?.setValues(savedData)
```

---

### 2. **UserProfileExample.tsx** - Styled Form with Custom Footer

**Use Case:** User settings, profile management, account pages

**Features Demonstrated:**

- ✅ Checkbox validation (terms and conditions)
- ✅ Textarea with character counter
- ✅ Date input
- ✅ Custom CSS styling (inline styles tag)
- ✅ Custom action footer with multiple buttons
- ✅ Reset confirmation dialog
- ✅ Validate button (check form validity without submitting)

**Key Patterns:**

```tsx
// Reset with confirmation
const handleReset = () => {
  if (confirm("Are you sure?")) {
    formRef.current?.reset()
  }
}

// Manual validation check
const isValid = formRef.current?.validate()
if (isValid) {
  const data = formRef.current?.getValues()
  handleSubmit(data)
}
```

---

### 3. **ContactFormExample.tsx** - Simple Contact Form

**Use Case:** Contact forms, support tickets, feedback forms

**Features Demonstrated:**

- ✅ Simple, clean implementation
- ✅ Textarea for long-form content
- ✅ Priority selection (enum validation)
- ✅ Inline styles with style tag
- ✅ Draft saving functionality
- ✅ Custom action bar

**Key Patterns:**

```tsx
// Simple validation and submit
const handleNext = () => {
  const isValid = formRef.current?.validate()
  if (isValid) {
    alert("Form is valid!")
  }
}
```

---

## 🎯 Common Patterns

### Pattern 1: Form with Custom Action Buttons

```tsx
export default function MyForm() {
  const formRef = createRef<FormModuleRef<FormValues>>()

  return (
    <>
      <FormModule
        ref={formRef}
        handleForm={myFormStructure}
        validate={schema}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        showButtons={false} // Hide default buttons
      />

      {/* Custom action buttons */}
      <ActionButtons
        onBack={handleBack}
        onSaveDraft={handleSaveDraft}
        onNext={handleNext}
      />
    </>
  )
}
```

### Pattern 2: Save Draft to LocalStorage

```tsx
const handleSaveDraft = () => {
  const currentValues = formRef.current?.getValues()
  if (currentValues) {
    localStorage.setItem("formDraft", JSON.stringify(currentValues))
    alert("Draft saved!")
  }
}

// Load draft on mount
useEffect(() => {
  const savedDraft = localStorage.getItem("formDraft")
  if (savedDraft && formRef.current) {
    formRef.current.setValues(JSON.parse(savedDraft))
  }
}, [])
```

### Pattern 3: Validate Before Navigation

```tsx
const handleNext = () => {
  const isValid = formRef.current?.validate()

  if (isValid) {
    const data = formRef.current?.getValues()
    // Navigate to next step with data
    router.push("/next-step", { state: data })
  } else {
    alert("Please fix validation errors")
  }
}
```

### Pattern 4: Form with Sections

```tsx
const MyForm: HandleForm<FormValues> = ({ handleChange, values, errors }) => {
  return [
    {
      section: {
        title: "Section 1",
        container: true,
        columns: 12,
        items: [
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div>
                <label>Field</label>
                <input
                  value={values.field}
                  onChange={(e) => handleChange("field", e.target.value)}
                />
                {errors.field && <span>{errors.field}</span>}
              </div>
            ),
          },
        ],
      },
    },
    // More sections...
  ]
}
```

---

## 🚀 How to Use These Examples

### 1. Copy the Example

Choose the example that matches your use case and copy the entire file.

### 2. Customize the Schema

Update the Zod schema to match your data structure:

```tsx
const mySchema = z.object({
  // Your fields here
  name: z.string().min(1),
  email: z.string().email(),
})
```

### 3. Update Initial Values

Match your schema:

```tsx
const initialValues = {
  name: "",
  email: "",
}
```

### 4. Customize the Form Structure

Update the `handleForm` function to create your layout:

```tsx
const MyFormStructure: HandleForm<MyFormValues> = ({
  handleChange,
  values,
  errors,
}) => {
  return [
    // Your form sections here
  ]
}
```

### 5. Implement Action Handlers

Customize what happens on back, save, continue, etc:

```tsx
const handleSubmit = (data) => {
  // Your API call or navigation logic
  fetch("/api/submit", {
    method: "POST",
    body: JSON.stringify(data),
  })
}
```

---

## 💡 Tips

### Tip 1: Use TypeScript

All examples use TypeScript for type safety:

```tsx
type FormValues = z.infer<typeof schema>
const formRef = createRef<FormModuleRef<FormValues>>()
```

### Tip 2: Responsive Breakpoints

Use responsive props for mobile-friendly layouts:

```tsx
{
  item: true,
  xs: 12,    // Full width on mobile
  md: 6,     // Half width on tablet+
  lg: 4,     // Third width on desktop
  itemnode: <YourField />
}
```

### Tip 3: Validation Messages

Customize Zod validation messages:

```tsx
z.string().min(5, "Must be at least 5 characters")
z.string().email("Please enter a valid email")
z.number().min(0, "Must be positive")
```

### Tip 4: Form Ref Methods

Available methods on form ref:

```tsx
formRef.current?.validate() // Returns boolean
formRef.current?.getValues() // Returns current form values
formRef.current?.setValues(data) // Set all values at once
formRef.current?.reset() // Reset to initial values
formRef.current?.setErrors(errors) // Set custom errors
```

---

## 🎨 Styling Options

### Option 1: Inline Styles

```tsx
<input style={{ padding: "0.5rem", border: "1px solid #ddd" }} />
```

### Option 2: Style Tag

```tsx
<style>{`
  .my-form input { padding: 0.5rem; }
`}</style>
```

### Option 3: CSS Modules

```tsx
import styles from "./MyForm.module.css"
;<input className={styles.input} />
```

### Option 4: CSS-in-JS (Styled Components, Emotion, etc.)

```tsx
const StyledInput = styled.input`
  padding: 0.5rem;
  border: 1px solid #ddd;
`
```

---

## 📚 Further Reading

- [Main Documentation](../README.md)
- [API Reference](../API.md)
- [Quick Start Guide](../QUICKSTART.md)
- [Contributing Guidelines](../CONTRIBUTING.md)

---

## 🤝 Need Help?

- Open an issue on GitHub
- Check the main README for more examples
- Review the API documentation

---

Happy coding! 🚀
