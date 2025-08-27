import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      className={classNames('p-4 mb-4 text-sm', {
        'bg-green-100 text-green-700': type === 'success',
        'bg-red-100 text-red-700': type === 'error',
        'bg-yellow-100 text-yellow-700': type === 'warning',
        'bg-blue-100 text-blue-700': type === 'info',
      })}
      role="alert"
      aria-live="assertive"
    >
      <span>{message}</span>
      {onClose && <button onClick={onClose} className="ml-4">Close</button>}
    </div>
  );
};

export default Alert;