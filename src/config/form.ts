/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 30,
      pattern: /^[a-zA-Z0-9_]+$/
    },
    password: {
      minLength: 8,
      requireNumbers: true,
      requireSpecialCharacters: true
    },
    email: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    }
  },
  errorMessages: {
    required: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    passwordMismatch: 'Passwords do not match'
  }
};