import React, { useState } from 'react';
import clsx from 'clsx';

interface TabsProps {
  tabs: { label: string; content: React.ReactNode }[];
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, className }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className={clsx('w-full', className)}>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex" aria-label="Tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={clsx(
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm',
                {
                  'border-blue-500 text-blue-600': index === activeTab,
                  'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300': index !== activeTab
                }
              )}
              onClick={() => setActiveTab(index)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="p-4">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;