import React from 'react';
import { Check } from 'lucide-react';

export const SuccessView: React.FC = () => {
  return (
    <div className="fade-in success-view">
      <div className="success-icon-wrapper">
        <Check size={40} className="success-icon" />
      </div>
      <h3 className="wizard-title">Registration Complete!</h3>
      <p className="wizard-subtitle" style={{ marginTop: '1rem' }}>
        Your account has been successfully created. We've sent a confirmation email with further instructions.
      </p>
    </div>
  );
};
