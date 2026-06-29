import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { wizardSchema, type WizardFormData } from '../../schema/wizardSchema';

import { ProgressBar } from './ProgressBar';
import { Step1PersonalInfo } from './steps/Step1PersonalInfo';
import { Step2AccountDetails } from './steps/Step2AccountDetails';
import { Step3Review } from './steps/Step3Review';
import { SuccessView } from './steps/SuccessView';

export const RegistrationWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const methods = useForm<WizardFormData>({
    resolver: zodResolver(wizardSchema),
    mode: 'onChange', // Validate on change as required
    defaultValues: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      email: '',
      password: '',
      confirmPassword: '',
    }
  });

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps + 1));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = () => {
    const finalData = methods.getValues();
    console.log('Final Registration Payload:', JSON.stringify(finalData, null, 2));
    setCurrentStep(4); // Step 4 is Success View
  };

  return (
    <div className="wizard-container">
      {currentStep <= totalSteps && (
        <>
          <div className="wizard-header">
            <h2 className="wizard-title">Create Account</h2>
          </div>
          <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
        </>
      )}

      <FormProvider {...methods}>
        <form onSubmit={(e) => e.preventDefault()}>
          {currentStep === 1 && <Step1PersonalInfo onNext={handleNext} />}
          {currentStep === 2 && <Step2AccountDetails onNext={handleNext} onBack={handleBack} />}
          {currentStep === 3 && <Step3Review onBack={handleBack} onSubmit={onSubmit} />}
          {currentStep === 4 && <SuccessView />}
        </form>
      </FormProvider>
    </div>
  );
};
