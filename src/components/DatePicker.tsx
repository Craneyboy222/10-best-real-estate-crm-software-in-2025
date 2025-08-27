import React from 'react';
import { DatePicker as AntDatePicker } from 'antd';
import 'antd/dist/antd.css';

interface DatePickerProps {
  onChange: (date: moment.Moment | null, dateString: string) => void;
  className?: string;
}

const DatePicker: React.FC<DatePickerProps> = ({ onChange, className = '' }) => {
  return (
    <AntDatePicker onChange={onChange} className={`date-picker ${className}`} aria-label="Date Picker" />
  );
};

export default DatePicker;
