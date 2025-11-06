import { z } from "zod"

/**
 * Common validation schemas for reuse
 */

export const validators = {
  // String validators
  email: z.email("Invalid email address"),
  url: z.url("Invalid URL"),
  uuid: z.uuid("Invalid UUID"),

  // Common string patterns
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be less than 20 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores"
    ),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),

  strongPassword: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[^a-zA-Z0-9]/,
      "Password must contain at least one special character"
    ),

  phone: z.string().regex(/^[\d\s\-\+\(\)]+$/, "Invalid phone number format"),

  // Number validators
  positiveNumber: z.number().positive("Must be a positive number"),
  age: z.number().min(0, "Age must be 0 or greater").max(150, "Invalid age"),
  percentage: z
    .number()
    .min(0, "Must be at least 0")
    .max(100, "Must be at most 100"),

  // Date validators
  futureDate: z.date().refine((date) => date > new Date(), {
    message: "Date must be in the future",
  }),
  pastDate: z.date().refine((date) => date < new Date(), {
    message: "Date must be in the past",
  }),

  // Array validators
  nonEmptyArray: z.array(z.any()).min(1, "At least one item is required"),
}

/**
 * Helper function to create a password confirmation schema
 */
export function createPasswordConfirmationSchema() {
  return z
    .object({
      password: validators.password,
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords don't match",
      path: ["confirmPassword"],
    })
}

/**
 * Helper function to create a date range schema
 */
export function createDateRangeSchema() {
  return z
    .object({
      startDate: z.date(),
      endDate: z.date(),
    })
    .refine((data) => data.endDate > data.startDate, {
      message: "End date must be after start date",
      path: ["endDate"],
    })
}

/**
 * Helper function to create a file upload schema
 */
export function createFileSchema(options?: {
  maxSize?: number // in bytes
  allowedTypes?: string[]
}) {
  const { maxSize = 5 * 1024 * 1024, allowedTypes = [] } = options || {}

  return z
    .instanceof(File)
    .refine((file) => file.size <= maxSize, {
      message: `File size must be less than ${maxSize / (1024 * 1024)}MB`,
    })
    .refine(
      (file) => allowedTypes.length === 0 || allowedTypes.includes(file.type),
      {
        message: `File type must be one of: ${allowedTypes.join(", ")}`,
      }
    )
}

/**
 * Utility to transform empty strings to undefined
 * Useful for optional fields that might be empty strings
 */
export const emptyStringToUndefined = z
  .string()
  .transform((val) => (val === "" ? undefined : val))

/**
 * Utility to transform string to number
 */
export const stringToNumber = z
  .string()
  .transform((val) => (val === "" ? undefined : Number(val)))
  .pipe(z.number().optional())

/**
 * Common schema patterns
 */
export const schemaPatterns = {
  // User registration
  userRegistration: z
    .object({
      username: validators.username,
      email: validators.email,
      password: validators.password,
      confirmPassword: z.string(),
      agreeToTerms: z.boolean().refine((val) => val === true, {
        message: "You must agree to the terms",
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords don't match",
      path: ["confirmPassword"],
    }),

  // User login
  userLogin: z.object({
    email: validators.email,
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().optional(),
  }),

  // Contact form
  contactForm: z.object({
    name: z.string().min(1, "Name is required"),
    email: validators.email,
    subject: z.string().min(1, "Subject is required"),
    message: z.string().min(10, "Message must be at least 10 characters"),
  }),

  // Address
  address: z.object({
    street: z.string().min(1, "Street is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, "Invalid ZIP code"),
    country: z.string().min(1, "Country is required"),
  }),
}

/**
 * Example usage:
 *
 * import { validators, schemaPatterns } from 'reactive-form-forge/validators'
 *
 * const mySchema = z.object({
 *   email: validators.email,
 *   password: validators.strongPassword,
 *   age: validators.age,
 * })
 *
 * // Or use a pre-built pattern
 * const loginSchema = schemaPatterns.userLogin
 */
