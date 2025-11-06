import React from "react"
import type { ChangeEvent } from "react"
import { useForm, Form, FormModule, FormDialog, GridRow, GridCol } from "../src"
import { z } from "zod"

// ============================================
// Example 1: Basic Form with useForm Hook
// ============================================

const basicSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  age: z.number().min(18, "Must be 18 or older").max(100),
})

type BasicFormValues = z.infer<typeof basicSchema>

export function BasicFormExample() {
  const { handleChange, handleSubmit, values, errors, handleReset } =
    useForm<BasicFormValues>(
      {
        firstName: "",
        lastName: "",
        email: "",
        age: 18,
      },
      basicSchema
    )

  const formConfig = [
    {
      section: {
        title: "Personal Information",
        line: true,
        container: true,
        columns: 12,
        spacing: "1rem",
        items: [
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
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  type="text"
                  value={values.firstName}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleChange("firstName", e.target.value)
                  }
                  style={{
                    padding: "0.5rem",
                    border: errors.firstName
                      ? "1px solid red"
                      : "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                {errors.firstName && (
                  <span style={{ color: "red", fontSize: "0.875rem" }}>
                    {errors.firstName}
                  </span>
                )}
              </div>
            ),
          },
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
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  type="text"
                  value={values.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  style={{
                    padding: "0.5rem",
                    border: errors.lastName
                      ? "1px solid red"
                      : "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                {errors.lastName && (
                  <span style={{ color: "red", fontSize: "0.875rem" }}>
                    {errors.lastName}
                  </span>
                )}
              </div>
            ),
          },
          {
            item: true,
            xs: 12,
            md: 8,
            itemnode: (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  style={{
                    padding: "0.5rem",
                    border: errors.email ? "1px solid red" : "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                {errors.email && (
                  <span style={{ color: "red", fontSize: "0.875rem" }}>
                    {errors.email}
                  </span>
                )}
              </div>
            ),
          },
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
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  type="number"
                  value={values.age}
                  onChange={(e) =>
                    handleChange("age", parseInt(e.target.value) || 0)
                  }
                  style={{
                    padding: "0.5rem",
                    border: errors.age ? "1px solid red" : "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                {errors.age && (
                  <span style={{ color: "red", fontSize: "0.875rem" }}>
                    {errors.age}
                  </span>
                )}
              </div>
            ),
          },
        ],
      },
    },
  ]

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
      <h1>Basic Form Example</h1>
      <Form form={formConfig} />
      <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
        <button
          onClick={() =>
            handleSubmit(() => {
              alert("Form submitted successfully!")
              console.log("Form values:", values)
            })
          }
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
        <button
          onClick={handleReset}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

// ============================================
// Example 2: Using FormModule
// ============================================

const userSchema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

type UserFormValues = z.infer<typeof userSchema>

export function FormModuleExample() {
  const handleForm = ({ handleChange, values, errors }: any) => [
    {
      section: {
        title: "Create Account",
        container: true,
        columns: 12,
        items: [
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
                <label>Username</label>
                <input
                  type="text"
                  value={values.username || ""}
                  onChange={(e) => handleChange("username", e.target.value)}
                  style={{
                    padding: "0.5rem",
                    border: errors.username
                      ? "1px solid red"
                      : "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                {errors.username && (
                  <span style={{ color: "red", fontSize: "0.875rem" }}>
                    {errors.username}
                  </span>
                )}
              </div>
            ),
          },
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
                <label>Password</label>
                <input
                  type="password"
                  value={values.password || ""}
                  onChange={(e) => handleChange("password", e.target.value)}
                  style={{
                    padding: "0.5rem",
                    border: errors.password
                      ? "1px solid red"
                      : "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                {errors.password && (
                  <span style={{ color: "red", fontSize: "0.875rem" }}>
                    {errors.password}
                  </span>
                )}
              </div>
            ),
          },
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
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={values.confirmPassword || ""}
                  onChange={(e) =>
                    handleChange("confirmPassword", e.target.value)
                  }
                  style={{
                    padding: "0.5rem",
                    border: errors.confirmPassword
                      ? "1px solid red"
                      : "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                {errors.confirmPassword && (
                  <span style={{ color: "red", fontSize: "0.875rem" }}>
                    {errors.confirmPassword}
                  </span>
                )}
              </div>
            ),
          },
        ],
      },
    },
  ]

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
      <h1>Form Module Example</h1>
      <FormModule
        handleForm={handleForm}
        validate={userSchema}
        initialValues={{ username: "", password: "", confirmPassword: "" }}
        onSubmit={(data) => {
          alert("Account created successfully!")
          console.log("User data:", data)
        }}
        submitButtonText="Create Account"
      />
    </div>
  )
}

// ============================================
// Example 3: Responsive Grid Layout
// ============================================

export function GridExample() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Responsive Grid Example</h1>
      <GridRow
        columns={12}
        gap="1rem"
        responsive={{
          xs: 1,
          sm: 2,
          md: 3,
          lg: 4,
        }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
          <GridCol
            key={num}
            span={3}
            responsive={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
          >
            <div
              style={{
                padding: "2rem",
                backgroundColor: "#007bff",
                color: "white",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              Item {num}
            </div>
          </GridCol>
        ))}
      </GridRow>
    </div>
  )
}
