import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData } from 'chart.js';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: object;
  ariaLabel: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, ariaLabel }) => {
  return (
    <div className="w-full h-full" role="img" aria-label={ariaLabel}>
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
