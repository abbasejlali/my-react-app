// src/validation/validationSchemas.ts
import * as yup from "yup";

// Step 0: Personal Info
export const personalSchema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  gender: yup.string().required("Gender is required"),
});

// Step 1: Contact Info
export const contactSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
});

// Step 2: Account Info
export const accountSchema = yup.object({
  username: yup.string().required("Username is required"),
  password: yup.string().min(6).required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

export const validationSchemas = [personalSchema, contactSchema, accountSchema];
