import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const percentage = Math.min(((currentStep - 1) / (totalSteps - 1)) * 100, 100);

  return (
    <div className="progress-container">
      <div className="progress-text">
        Step {Math.min(currentStep, totalSteps)} of {totalSteps}
      </div>
      <div className="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
