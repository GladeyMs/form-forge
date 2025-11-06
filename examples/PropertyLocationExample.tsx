import React, { createRef } from "react"
import { z } from "zod"
import FormModule, { type FormModuleRef } from "../src/modules/Form"
import { GridRow, GridCol } from "../src/components/Grid"
import type { HandleForm } from "../src/hooks/useForm"

// ============================================
// 1. DEFINE VALIDATION SCHEMA
// ============================================
const propertyLocationSchema = z.object({
  propertyType: z.string().min(1, "Property type is required"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, "Invalid ZIP code format"),
  country: z.string().min(2, "Country is required"),
  bedrooms: z.number().min(0, "Bedrooms must be 0 or more"),
  bathrooms: z.number().min(0, "Bathrooms must be 0 or more"),
  squareFeet: z.number().min(1, "Square feet must be greater than 0"),
  yearBuilt: z
    .number()
    .min(1800, "Year must be after 1800")
    .max(new Date().getFullYear(), `Year cannot be in the future`),
})

type PropertyLocationFormValues = z.infer<typeof propertyLocationSchema>

// ============================================
// 2. DEFINE INITIAL VALUES
// ============================================
const propertyLocationInitialValues: PropertyLocationFormValues = {
  propertyType: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  country: "USA",
  bedrooms: 0,
  bathrooms: 0,
  squareFeet: 0,
  yearBuilt: new Date().getFullYear(),
}

// ============================================
// 3. DEFINE FORM STRUCTURE
// ============================================
const PropertyLocationForm: HandleForm<PropertyLocationFormValues> = ({
  handleChange,
  values,
  errors,
}) => {
  return [
    {
      section: {
        title: "Property Information",
        container: true,
        columns: 12,
        items: [
          // Property Type
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="propertyType"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  Property Type *
                </label>
                <select
                  id="propertyType"
                  value={values.propertyType}
                  onChange={(e) => handleChange("propertyType", e.target.value)}
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.propertyType ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                >
                  <option value="">Select type...</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="condo">Condo</option>
                  <option value="townhouse">Townhouse</option>
                  <option value="land">Land</option>
                </select>
                {errors.propertyType && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.propertyType}
                  </span>
                )}
              </div>
            ),
          },

          // Country
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="country"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  Country *
                </label>
                <select
                  id="country"
                  value={values.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.country ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                >
                  <option value="USA">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="Mexico">Mexico</option>
                  <option value="UK">United Kingdom</option>
                </select>
                {errors.country && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.country}
                  </span>
                )}
              </div>
            ),
          },
        ],
      },
    },
    {
      section: {
        title: "Address Details",
        container: true,
        columns: 12,
        items: [
          // Address
          {
            item: true,
            xs: 12,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="address"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  Street Address *
                </label>
                <input
                  id="address"
                  type="text"
                  value={values.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="123 Main Street"
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.address ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.address && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.address}
                  </span>
                )}
              </div>
            ),
          },

          // City
          {
            item: true,
            xs: 12,
            md: 4,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="city"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  value={values.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  placeholder="New York"
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${errors.city ? "#dc3545" : "#ced4da"}`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.city && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.city}
                  </span>
                )}
              </div>
            ),
          },

          // State
          {
            item: true,
            xs: 12,
            md: 4,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="state"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  State *
                </label>
                <input
                  id="state"
                  type="text"
                  value={values.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                  placeholder="NY"
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${errors.state ? "#dc3545" : "#ced4da"}`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.state && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.state}
                  </span>
                )}
              </div>
            ),
          },

          // ZIP Code
          {
            item: true,
            xs: 12,
            md: 4,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="zipCode"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  ZIP Code *
                </label>
                <input
                  id="zipCode"
                  type="text"
                  value={values.zipCode}
                  onChange={(e) => handleChange("zipCode", e.target.value)}
                  placeholder="12345"
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.zipCode ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.zipCode && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.zipCode}
                  </span>
                )}
              </div>
            ),
          },
        ],
      },
    },
    {
      section: {
        title: "Property Specifications",
        container: true,
        columns: 12,
        items: [
          // Bedrooms
          {
            item: true,
            xs: 12,
            md: 3,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="bedrooms"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  Bedrooms *
                </label>
                <input
                  id="bedrooms"
                  type="number"
                  value={values.bedrooms}
                  onChange={(e) =>
                    handleChange("bedrooms", Number(e.target.value))
                  }
                  min="0"
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.bedrooms ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.bedrooms && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.bedrooms}
                  </span>
                )}
              </div>
            ),
          },

          // Bathrooms
          {
            item: true,
            xs: 12,
            md: 3,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="bathrooms"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  Bathrooms *
                </label>
                <input
                  id="bathrooms"
                  type="number"
                  value={values.bathrooms}
                  onChange={(e) =>
                    handleChange("bathrooms", Number(e.target.value))
                  }
                  min="0"
                  step="0.5"
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.bathrooms ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.bathrooms && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.bathrooms}
                  </span>
                )}
              </div>
            ),
          },

          // Square Feet
          {
            item: true,
            xs: 12,
            md: 3,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="squareFeet"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  Square Feet *
                </label>
                <input
                  id="squareFeet"
                  type="number"
                  value={values.squareFeet}
                  onChange={(e) =>
                    handleChange("squareFeet", Number(e.target.value))
                  }
                  min="1"
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.squareFeet ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.squareFeet && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.squareFeet}
                  </span>
                )}
              </div>
            ),
          },

          // Year Built
          {
            item: true,
            xs: 12,
            md: 3,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label
                  htmlFor="yearBuilt"
                  style={{ fontWeight: 600, fontSize: "0.875rem" }}
                >
                  Year Built *
                </label>
                <input
                  id="yearBuilt"
                  type="number"
                  value={values.yearBuilt}
                  onChange={(e) =>
                    handleChange("yearBuilt", Number(e.target.value))
                  }
                  min="1800"
                  max={new Date().getFullYear()}
                  style={{
                    padding: "0.5rem",
                    border: `1px solid ${
                      errors.yearBuilt ? "#dc3545" : "#ced4da"
                    }`,
                    borderRadius: "4px",
                    fontSize: "1rem",
                  }}
                />
                {errors.yearBuilt && (
                  <span style={{ color: "#dc3545", fontSize: "0.875rem" }}>
                    {errors.yearBuilt}
                  </span>
                )}
              </div>
            ),
          },
        ],
      },
    },
  ]
}

// ============================================
// 4. REUSABLE FORM CARD COMPONENT
// ============================================
interface FormCardProps {
  children: React.ReactNode
  title?: string
}

const FormCard: React.FC<FormCardProps> = ({ children, title }) => {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        padding: "2rem",
        marginBottom: "1rem",
      }}
    >
      {title && (
        <h2
          style={{ marginTop: 0, marginBottom: "1.5rem", fontSize: "1.5rem" }}
        >
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}

// ============================================
// 5. REUSABLE ACTION BUTTONS COMPONENT
// ============================================
interface ActionButtonsProps {
  onBack?: () => void
  onSaveDraft?: () => void
  onNext: () => void
  backLabel?: string
  saveDraftLabel?: string
  nextLabel?: string
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onBack,
  onSaveDraft,
  onNext,
  backLabel = "Back",
  saveDraftLabel = "Save Draft",
  nextLabel = "Continue",
}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem",
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            style={{
              padding: "0.5rem 1.5rem",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 500,
            }}
          >
            {backLabel}
          </button>
        )}
      </div>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        {onSaveDraft && (
          <button
            type="button"
            onClick={onSaveDraft}
            style={{
              padding: "0.5rem 1.5rem",
              backgroundColor: "#ffc107",
              color: "#212529",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 500,
            }}
          >
            {saveDraftLabel}
          </button>
        )}
        <button
          type="button"
          onClick={onNext}
          style={{
            padding: "0.5rem 1.5rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: 500,
          }}
        >
          {nextLabel}
        </button>
      </div>
    </div>
  )
}

// ============================================
// 6. MAIN EXAMPLE PAGE COMPONENT
// ============================================
export default function PropertyLocationExample(): React.JSX.Element {
  const formRef = createRef<FormModuleRef<PropertyLocationFormValues>>()

  const handleBack = () => {
    alert("Back button clicked")
    // Navigate to previous step
    // router.push('/previous-step')
  }

  const handleSaveDraft = () => {
    // Get current form values
    const currentValues = formRef.current?.getValues()
    console.log("Saving draft:", currentValues)

    // Save to localStorage or API
    if (currentValues) {
      localStorage.setItem("propertyDraft", JSON.stringify(currentValues))
      alert("Draft saved successfully!")
    }
  }

  const handleNext = () => {
    // Validate form before continuing
    const isValid = formRef.current?.validate()

    if (isValid) {
      const formData = formRef.current?.getValues()
      console.log("Form is valid, proceeding with data:", formData)

      // Navigate to next step
      // router.push('/next-step', { state: formData })
      alert("Form is valid! Proceeding to next step...")
    } else {
      alert("Please fix the validation errors before continuing")
    }
  }

  const handleSubmit = (data: PropertyLocationFormValues) => {
    console.log("Form submitted with data:", data)

    // API call example:
    // fetch('/api/property-location', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data),
    // })
    //   .then(response => response.json())
    //   .then(result => {
    //     console.log('Success:', result)
    //     // Navigate to next step
    //   })
    //   .catch(error => {
    //     console.error('Error:', error)
    //   })

    alert(`Property Location submitted:\n${JSON.stringify(data, null, 2)}`)
  }

  // Load draft on component mount
  React.useEffect(() => {
    const savedDraft = localStorage.getItem("propertyDraft")
    if (savedDraft && formRef.current) {
      const draftData = JSON.parse(savedDraft)
      formRef.current.setValues(draftData)
      console.log("Loaded draft from localStorage")
    }
  }, [])

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ marginBottom: "2rem" }}>Property Location Form</h1>

      <FormCard>
        <FormModule
          ref={formRef}
          handleForm={PropertyLocationForm}
          validate={propertyLocationSchema}
          initialValues={propertyLocationInitialValues}
          onSubmit={handleSubmit}
          showButtons={false} // We'll use our custom ActionButtons instead
        />
      </FormCard>

      <ActionButtons
        onBack={handleBack}
        onSaveDraft={handleSaveDraft}
        onNext={handleNext}
      />
    </div>
  )
}
