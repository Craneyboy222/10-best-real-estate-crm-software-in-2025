import React from 'react';

export function LoadingSpinner() {
  return <div className="spinner"></div>;
}

export function ErrorMessage({ message }: { message: string }) {
  return <div className="error">{message}</div>;
}
