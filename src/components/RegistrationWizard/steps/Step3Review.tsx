import React from 'react';
import { useFormContext } from 'react-hook-form';
import type { WizardFormData } from '../../../schema/wizardSchema';

interface Step3Props {
  onBack: () => void;
  onSubmit: () => void;
}

export const Step3Review: React.FC<Step3Props> = ({ onBack, onSubmit }) => {
  const { getValues } = useFormContext<WizardFormData>();
  const values = getValues();

  return (
    <div className="slide-in">
      <h3 className="wizard-subtitle" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        Review your details
      </h3>

      <div className="review-container">
        <div className="review-section">
          <h4>Personal Information</h4>
          <div className="review-item">
            <span className="review-label">First Name</span>
            <span className="review-value">{values.firstName}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Last Name</span>
            <span className="review-value">{values.lastName}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Date of Birth</span>
            <span className="review-value">{values.dateOfBirth}</span>
          </div>
        </div>

        <div className="review-section">
          <h4>Account Details</h4>
          <div className="review-item">
            <span className="review-label">Email</span>
            <span className="review-value">{values.email}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Password</span>
            <span className="review-value">••••••••</span>
          </div>
        </div>
      </div>

      <div className="button-group">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
        <button type="button" className="btn btn-primary" onClick={onSubmit}>
          Submit Registration
        </button>
      </div>
    </div>
  );
};
