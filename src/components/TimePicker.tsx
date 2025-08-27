import React from 'react';
import { TimePicker as AntTimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  onChange: (time: moment.Moment | null, timeString: string) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ onChange, className = '' }) => {
  return (
    <AntTimePicker onChange={onChange} className={`time-picker ${className}`} aria-label="Time Picker" />
  );
};

export default TimePicker;
