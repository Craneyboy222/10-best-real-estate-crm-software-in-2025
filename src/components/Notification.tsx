import React from 'react';
import Alert from './Alert';

interface NotificationProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  visible: boolean;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ type, message, visible, onClose }) => {
  if (!visible) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <Alert type={type} message={message} onClose={onClose} />
    </div>
  );
};

export default Notification;