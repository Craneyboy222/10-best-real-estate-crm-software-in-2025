import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: string[];
  children: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ steps, children }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div>
      <Stepper steps={steps} currentStep={currentStep} />
      <div>{children[currentStep]}</div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} disabled={currentStep === 0} className="btn btn-secondary">
          Previous
        </button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="btn btn-primary">
          {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Wizard;
