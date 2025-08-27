import React from 'react';
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface BarChartProps {
  data: any[];
  xDataKey: string;
  barDataKey: string;
  barName: string;
}

const BarChart: React.FC<BarChartProps> = ({ data, xDataKey, barDataKey, barName }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ReBarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xDataKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey={barDataKey} name={barName} fill="#8884d8" />
      </ReBarChart>
    </ResponsiveContainer>
  );
};

export default BarChart;
