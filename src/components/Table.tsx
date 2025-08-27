import React from 'react';

interface TableProps {
  headers: string[];
  data: Array<{ [key: string]: any }>;
}

const Table: React.FC<TableProps> = ({ headers, data }) => (
  <table className="min-w-full bg-white border border-gray-200">
    <thead>
      <tr>
        {headers.map((header) => (
          <th
            key={header}
            className="px-4 py-2 text-left bg-gray-100 border-b border-gray-200"
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {data.map((row, index) => (
        <tr key={index} className="border-b border-gray-200">
          {headers.map((header) => (
            <td key={header} className="px-4 py-2">
              {row[header]}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default Table;