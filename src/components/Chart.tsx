import React from 'react';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className = '' }) => {
  return (
    <div className={`chart-container ${className}`} aria-label="Chart">
      <Bar data={data} options={options} />
    </div>
  );
};

export default Chart;
