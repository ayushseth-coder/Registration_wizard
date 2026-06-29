import React from 'react';
import { useFormContext } from 'react-hook-form';
import type { WizardFormData } from '../../../schema/wizardSchema';

interface Step1Props {
  onNext: () => void;
}

export const Step1PersonalInfo: React.FC<Step1Props> = ({ onNext }) => {
  const { register, formState: { errors }, trigger } = useFormContext<WizardFormData>();

  const handleNext = async () => {
    // Validate only Step 1 fields before proceeding
    const isStepValid = await trigger(['firstName', 'lastName', 'dateOfBirth']);
    if (isStepValid) {
      onNext();
    }
  };

  // Determine if the Next button should be disabled
  // react-hook-form's isValid is true only if the ENTIRE form is valid, 
  // but we can check if there are no errors on these fields and they are touched/dirty, 
  // or simply rely on `isValid` if we are using step-by-step validation. 
  // Since we use a single schema, we need to check specific fields.
  // We can just rely on the formState.errors for these specific fields, 
  // and check if they have values via watch, but for simplicity we will just let handleNext trigger validation,
  // OR we can dynamically disable if any of these fields have errors.
  
  // A better approach for "disable Next until current step is valid" is to use `watch`
  const { watch } = useFormContext<WizardFormData>();
  const firstName = watch('firstName');
  const lastName = watch('lastName');
  const dateOfBirth = watch('dateOfBirth');
  
  const isNextDisabled = !firstName || !lastName || !dateOfBirth || !!errors.firstName || !!errors.lastName || !!errors.dateOfBirth;

  return (
    <div className="fade-in">
      <h3 className="wizard-subtitle" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        Tell us a bit about yourself
      </h3>
      
      <div className="form-group">
        <label className="form-label" htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          type="text"
          className={`form-input ${errors.firstName ? 'error' : ''}`}
          placeholder="e.g. Jane"
          {...register('firstName')}
        />
        {errors.firstName && <span className="error-message">{errors.firstName.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="lastName">Last Name</label>
        <input
          id="lastName"
          type="text"
          className={`form-input ${errors.lastName ? 'error' : ''}`}
          placeholder="e.g. Doe"
          {...register('lastName')}
        />
        {errors.lastName && <span className="error-message">{errors.lastName.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="dateOfBirth">Date of Birth</label>
        <input
          id="dateOfBirth"
          type="date"
          className={`form-input ${errors.dateOfBirth ? 'error' : ''}`}
          {...register('dateOfBirth')}
        />
        {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth.message}</span>}
      </div>

      <div className="button-group">
        <button 
          type="button" 
          className="btn btn-primary" 
          onClick={handleNext}
          disabled={isNextDisabled}
          style={{ marginLeft: 'auto' }}
        >
          Next Step
        </button>
      </div>
    </div>
  );
};
