import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between pb-4">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className={`step ${index <= currentStep ? 'completed' : ''}`}>{index + 1}</div>
          <p className="ml-2 text-sm font-medium">{step}</p>
          {index < steps.length - 1 && <div className="flex-1 h-1 bg-gray-200 mx-2"></div>}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
