# To run on local development
### `npm install`
### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

# Harrison.Ai – Task 2: Login Form Validation

This project implements a fully validated login form using **React**, **Material UI**, and **Jest**.  
It was completed as part of the Harrison.Ai Frontend Engineering Virtual Experience Program.

The solution includes:

- Email + password validation using custom logic and `email-validator`
- Inline Material UI error messages
- A success Snackbar on valid submission
- A complete Jest test suite for:
  - Email validation
  - Password validation
  - UI behavior (form errors, success state)
- Clean, modular folder structure
- Professional GitHub setup with `.gitignore` and documentation

---

## 🚀 Features

### 🔐 Validation Rules
**Email**
- Must be a valid email format (checked with `email-validator`)

**Password**
- Minimum 8 characters  
- At least one uppercase letter  
- At least one lowercase letter  
- At least one digit  
- At least one special character  

### 🎨 UI/UX
- Built with **Material UI**
- Inline error messages using `TextField`’s `error` + `helperText`
- Success Snackbar using `Alert` + `Snackbar`
- Responsive layout using `Grid` and `Box`

### 🧪 Testing
All validation and UI behavior is tested using:

- **Jest**
- **React Testing Library**

Run tests with:

```bash
npm test
