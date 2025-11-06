import React, { createRef } from "react"
import { z } from "zod"
import FormModule, { type FormModuleRef } from "../src/modules/Form"
import type { HandleForm } from "../src/hooks/useForm"

// ============================================
// SIMPLE CONTACT FORM EXAMPLE
// ============================================

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  priority: z.enum(["low", "medium", "high"]),
})

type ContactFormValues = z.infer<typeof contactFormSchema>

const contactFormInitialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  priority: "medium",
}

const ContactForm: HandleForm<ContactFormValues> = ({
  handleChange,
  values,
  errors,
}) => {
  return [
    {
      section: {
        title: "Contact Us",
        container: true,
        columns: 12,
        items: [
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div>
                <label htmlFor="name">Name *</label>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Your name"
                />
                {errors.name && <span className="error">{errors.name}</span>}
              </div>
            ),
          },
          {
            item: true,
            xs: 12,
            md: 6,
            itemnode: (
              <div>
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="your.email@example.com"
                />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
            ),
          },
          {
            item: true,
            xs: 12,
            md: 8,
            itemnode: (
              <div>
                <label htmlFor="subject">Subject *</label>
                <input
                  id="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="What is this about?"
                />
                {errors.subject && (
                  <span className="error">{errors.subject}</span>
                )}
              </div>
            ),
          },
          {
            item: true,
            xs: 12,
            md: 4,
            itemnode: (
              <div>
                <label htmlFor="priority">Priority *</label>
                <select
                  id="priority"
                  value={values.priority}
                  onChange={(e) => handleChange("priority", e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                {errors.priority && (
                  <span className="error">{errors.priority}</span>
                )}
              </div>
            ),
          },
          {
            item: true,
            xs: 12,
            itemnode: (
              <div>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell us more..."
                  rows={5}
                />
                {errors.message && (
                  <span className="error">{errors.message}</span>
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
// PAGE COMPONENT WITH CUSTOM ACTIONS
// ============================================
export default function ContactFormExample(): React.JSX.Element {
  const formRef = createRef<FormModuleRef<ContactFormValues>>()

  const handleBack = () => {
    alert("Back button clicked")
  }

  const handleSaveDraft = () => {
    const currentValues = formRef.current?.getValues()
    if (currentValues) {
      localStorage.setItem("contactFormDraft", JSON.stringify(currentValues))
      alert("Draft saved!")
    }
  }

  const handleNext = () => {
    const isValid = formRef.current?.validate()
    if (isValid) {
      alert("Form is valid! Proceeding...")
    } else {
      alert("Please fix validation errors")
    }
  }

  const handleSubmit = (data: ContactFormValues) => {
    console.log("Contact form submitted:", data)
    alert(`Message sent!\n\nFrom: ${data.name}\nPriority: ${data.priority}`)
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem" }}>
      <style>{`
        .contact-form label {
          display: block;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #333;
        }
        .contact-form input,
        .contact-form select,
        .contact-form textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 1rem;
        }
        .contact-form input:focus,
        .contact-form select:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: #007bff;
        }
        .contact-form .error {
          color: #dc3545;
          font-size: 0.875rem;
          margin-top: 0.25rem;
          display: block;
        }
        .action-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1.5rem;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 4px;
        }
        .btn {
          padding: 0.6rem 1.5rem;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 500;
        }
        .btn-back { background: #6c757d; color: white; }
        .btn-draft { background: #ffc107; color: #000; }
        .btn-next { background: #007bff; color: white; }
      `}</style>

      <div className="contact-form">
        <FormModule
          ref={formRef}
          handleForm={ContactForm}
          validate={contactFormSchema}
          initialValues={contactFormInitialValues}
          onSubmit={handleSubmit}
          showButtons={false}
        />
      </div>

      <div className="action-bar">
        <button className="btn btn-back" onClick={handleBack}>
          Back
        </button>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="btn btn-draft" onClick={handleSaveDraft}>
            Save Draft
          </button>
          <button className="btn btn-next" onClick={handleNext}>
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}
