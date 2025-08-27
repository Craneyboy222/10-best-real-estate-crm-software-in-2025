import React from 'react';

interface MetricProps {
  label: string;
  value: number;
}

const Metric: React.FC<MetricProps> = ({ label, value }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <div className="text-sm font-medium text-gray-500 truncate">{label}</div>
      <div className="mt-1 text-3xl font-semibold text-gray-900">{value}</div>
    </div>
  );
};

export default Metric;
