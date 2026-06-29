# Sprint 7 – Multi-Step Registration Wizard

## Project Overview
This project is part of Sprint 7 and focuses on building a modern
multi-step registration wizard, which is commonly used in SaaS and
FinTech applications.

The goal of this sprint is to design a user-friendly onboarding flow
that collects user data step-by-step instead of using a long single form.

## live Demo (Vercel) Link- 
" https://registration-wizard-neon-sigma.vercel.app/ "

## Repository Link-
" https://github.com/ayushseth-coder/Registration_wizard.git "
---

## Engineering Objective
To create a multi-step registration wizard that:
- Preserves user-entered data across steps
- Validates inputs in real time
- Follows enterprise-level frontend architecture
- Provides a smooth and intuitive user experience

---

## Features Implemented

### Step 1: Personal Information
- First Name 
- Last Name
- Date of Birth

### Step 2: Account Details
- Email validation using regex
- Password length validation (minimum 8 characters)
- Confirm password match validation
- Show / Hide password toggle

### Step 3: Review & Submit
- Displays all entered user information
- Final submission logs the payload to the console
- Shows success message after submission

---

## Navigation Logic
- Next and Back buttons are implemented
- Navigation does not reset entered data
- Users can move freely between steps

---

## State Management
- Centralized state management using `react-hook-form`
- Parent-level control ensures data persistence
- Prevents loss of user data during step transitions

---

## Validation & UX Enhancements
- Real-time validation using `onChange`
- Error messages displayed dynamically
- Next button disabled until current step is valid
- Dynamic progress indicator (Step X of 3)

---

## Enterprise Architecture
- `react-hook-form` used for efficient form handling
- Schema validation implemented using `zod` or `yup`
- Modular component structure
- Minimal re-renders for better performance

---

## Technologies Used
- React.js
- react-hook-form
- zod / yup
- JavaScript
- CSS

---

## Learning Outcome
- Understanding multi-step form architecture
- Implementing real-time client-side validation
- Managing complex form state efficiently
- Building enterprise-ready onboarding flows

---

## Conclusion
This project successfully demonstrates how modern applications handle
user onboarding using multi-step registration flows while maintaining
performance, usability, and data integrity.