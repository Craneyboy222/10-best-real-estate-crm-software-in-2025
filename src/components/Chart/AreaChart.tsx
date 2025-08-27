import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData } from 'chart.js';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: object;
  ariaLabel: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, ariaLabel }) => {
  const areaOptions = {
    ...options,
    elements: {
      line: {
        tension: 0.4,
        borderWidth: 2
      },
      point: {
        radius: 0
      }
    }
  };

  return (
    <div className="w-full h-full" role="img" aria-label={ariaLabel}>
      <Line data={data} options={areaOptions} />
    </div>
  );
};

export default AreaChart;
