import React, { createRef } from "react"
import { z } from "zod"
import FormModule, { type FormModuleRef } from "../src/modules/Form"
import type { HandleForm } from "../src/hooks/useForm"

// ============================================
// USER PROFILE FORM EXAMPLE
// ============================================

const userProfileSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(/^\d{3}-\d{3}-\d{4}$/, "Phone must be in format: 123-456-7890"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z
    .enum(["male", "female", "other", "prefer-not-to-say"])
    .refine((val) => val !== undefined, {
      message: "Please select a gender",
    }),
  bio: z.string().max(500, "Bio must be 500 characters or less").optional(),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
})

type UserProfileFormValues = z.infer<typeof userProfileSchema>

const userProfileInitialValues: UserProfileFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "prefer-not-to-say",
  bio: "",
  agreeToTerms: false,
}

const UserProfileForm: HandleForm<UserProfileFormValues> = ({
  handleChange,
  values,
  errors,
}) => {
  return [
    {
      section: {
        title: "Personal Information",
        container: true,
        columns: 12,
        items: [
          // First Name
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div className="form-field">
                <label htmlFor="firstName">First Name *</label>
                <input
                  id="firstName"
                  type="text"
                  value={values.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  placeholder="John"
                />
                {errors.firstName && (
                  <span className="error">{errors.firstName}</span>
                )}
              </div>
            ),
          },

          // Last Name
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div className="form-field">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  id="lastName"
                  type="text"
                  value={values.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  placeholder="Doe"
                />
                {errors.lastName && (
                  <span className="error">{errors.lastName}</span>
                )}
              </div>
            ),
          },

          // Email
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div className="form-field">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="john.doe@example.com"
                />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
            ),
          },

          // Phone
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div className="form-field">
                <label htmlFor="phone">Phone *</label>
                <input
                  id="phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="123-456-7890"
                />
                {errors.phone && <span className="error">{errors.phone}</span>}
              </div>
            ),
          },

          // Date of Birth
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div className="form-field">
                <label htmlFor="dateOfBirth">Date of Birth *</label>
                <input
                  id="dateOfBirth"
                  type="date"
                  value={values.dateOfBirth}
                  onChange={(e) => handleChange("dateOfBirth", e.target.value)}
                />
                {errors.dateOfBirth && (
                  <span className="error">{errors.dateOfBirth}</span>
                )}
              </div>
            ),
          },

          // Gender
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div className="form-field">
                <label htmlFor="gender">Gender *</label>
                <select
                  id="gender"
                  value={values.gender}
                  onChange={(e) => handleChange("gender", e.target.value)}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
                {errors.gender && (
                  <span className="error">{errors.gender}</span>
                )}
              </div>
            ),
          },

          // Bio
          {
            item: true,
            xs: 12,
            itemnode: (
              <div className="form-field">
                <label htmlFor="bio">Bio (Optional)</label>
                <textarea
                  id="bio"
                  value={values.bio}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={4}
                  maxLength={500}
                />
                <small>{values.bio?.length || 0}/500 characters</small>
                {errors.bio && <span className="error">{errors.bio}</span>}
              </div>
            ),
          },

          // Terms and Conditions
          {
            item: true,
            xs: 12,
            itemnode: (
              <div className="form-field">
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={values.agreeToTerms}
                    onChange={(e) =>
                      handleChange("agreeToTerms", e.target.checked)
                    }
                  />
                  <span>I agree to the terms and conditions *</span>
                </label>
                {errors.agreeToTerms && (
                  <span className="error">{errors.agreeToTerms}</span>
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
// STYLED COMPONENTS
// ============================================
const styles = `
  .user-profile-example {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  }

  .user-profile-example h1 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    color: #212529;
  }

  .user-profile-example .subtitle {
    color: #6c757d;
    margin-bottom: 2rem;
  }

  .form-container {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 2rem;
  }

  .form-field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .form-field label {
    font-weight: 600;
    font-size: 0.875rem;
    color: #495057;
  }

  .form-field input,
  .form-field select,
  .form-field textarea {
    padding: 0.5rem;
    border: 1px solid #ced4da;
    border-radius: 4px;
    font-size: 1rem;
    transition: border-color 0.2s;
  }

  .form-field input:focus,
  .form-field select:focus,
  .form-field textarea:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
  }

  .form-field input[type="checkbox"] {
    width: auto;
  }

  .form-field .error {
    color: #dc3545;
    font-size: 0.875rem;
  }

  .form-field small {
    color: #6c757d;
    font-size: 0.75rem;
  }

  .action-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e9ecef;
  }

  .btn {
    padding: 0.5rem 1.5rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 500;
    transition: all 0.2s;
  }

  .btn-secondary {
    background-color: #6c757d;
    color: white;
  }

  .btn-secondary:hover {
    background-color: #5a6268;
  }

  .btn-primary {
    background-color: #007bff;
    color: white;
  }

  .btn-primary:hover {
    background-color: #0056b3;
  }

  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

// ============================================
// MAIN COMPONENT
// ============================================
export default function UserProfileExample(): React.JSX.Element {
  const formRef = createRef<FormModuleRef<UserProfileFormValues>>()

  const handleReset = () => {
    if (confirm("Are you sure you want to reset the form?")) {
      formRef.current?.reset()
    }
  }

  const handleSubmit = (data: UserProfileFormValues) => {
    console.log("Form submitted:", data)

    // Simulate API call
    alert(
      `Profile Updated!\n\nName: ${data.firstName} ${data.lastName}\nEmail: ${data.email}`
    )

    // Example API call:
    // fetch('/api/user/profile', {
    //   method: 'PUT',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data),
    // })
  }

  const handleValidate = () => {
    const isValid = formRef.current?.validate()
    if (isValid) {
      alert("✓ Form is valid!")
    } else {
      alert("✗ Form has validation errors. Please check the fields.")
    }
  }

  return (
    <>
      <style>{styles}</style>
      <div className="user-profile-example">
        <h1>User Profile</h1>
        <p className="subtitle">Update your personal information</p>

        <div className="form-container">
          <FormModule
            ref={formRef}
            handleForm={UserProfileForm}
            validate={userProfileSchema}
            initialValues={userProfileInitialValues}
            onSubmit={handleSubmit}
            showButtons={false}
          />

          <div className="action-footer">
            <button className="btn btn-secondary" onClick={handleReset}>
              Reset Form
            </button>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button className="btn btn-secondary" onClick={handleValidate}>
                Validate
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  const isValid = formRef.current?.validate()
                  if (isValid) {
                    const data = formRef.current?.getValues()
                    if (data) handleSubmit(data)
                  }
                }}
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
