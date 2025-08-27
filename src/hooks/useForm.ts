import { useState, ChangeEvent, FormEvent } from 'react';

interface FormState<T> {
  values: T;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (callback: () => void) => (event: FormEvent) => void;
}

export function useForm<T>(initialValues: T): FormState<T> {
  const [values, setValues] = useState<T>(initialValues);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = (callback: () => void) => (event: FormEvent) => {
    event.preventDefault();
    callback();
  };

  return { values, handleChange, handleSubmit };
}