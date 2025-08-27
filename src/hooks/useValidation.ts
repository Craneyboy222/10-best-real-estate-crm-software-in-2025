import { useState } from 'react';

interface ValidationState {
  errors: Record<string, string>;
  validate: (fieldName: string, value: string) => void;
}

export function useValidation(): ValidationState {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (fieldName: string, value: string) => {
    const newErrors = { ...errors };
    if (fieldName === 'email' && !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value)) {
      newErrors.email = 'Invalid email address';
    } else {
      delete newErrors.email;
    }
    setErrors(newErrors);
  };

  return { errors, validate };
}