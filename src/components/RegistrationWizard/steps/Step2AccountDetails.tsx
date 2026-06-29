import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import type { WizardFormData } from '../../../schema/wizardSchema';

interface Step2Props {
  onNext: () => void;
  onBack: () => void;
}

export const Step2AccountDetails: React.FC<Step2Props> = ({ onNext, onBack }) => {
  const { register, formState: { errors }, trigger, watch } = useFormContext<WizardFormData>();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleNext = async () => {
    const isStepValid = await trigger(['email', 'password', 'confirmPassword']);
    if (isStepValid) {
      onNext();
    }
  };

  const email = watch('email');
  const password = watch('password');
  const confirmPassword = watch('confirmPassword');

  const isNextDisabled = !email || !password || !confirmPassword || !!errors.email || !!errors.password || !!errors.confirmPassword || password !== confirmPassword;

  return (
    <div className="slide-in">
      <h3 className="wizard-subtitle" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        Set up your account credentials
      </h3>

      <div className="form-group">
        <label className="form-label" htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          className={`form-input ${errors.email ? 'error' : ''}`}
          placeholder="name@company.com"
          {...register('email')}
        />
        {errors.email && <span className="error-message">{errors.email.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="password">Password</label>
        <div className="input-wrapper">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            className={`form-input ${errors.password ? 'error' : ''}`}
            placeholder="Min. 8 characters"
            {...register('password')}
          />
          <button 
            type="button" 
            className="icon-btn" 
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <span className="error-message">{errors.password.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
        <div className="input-wrapper">
          <input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
            placeholder="Must match password"
            {...register('confirmPassword')}
          />
          <button 
            type="button" 
            className="icon-btn" 
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.confirmPassword && <span className="error-message">{errors.confirmPassword.message}</span>}
      </div>

      <div className="button-group">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
        <button 
          type="button" 
          className="btn btn-primary" 
          onClick={handleNext}
          disabled={isNextDisabled}
        >
          Review
        </button>
      </div>
    </div>
  );
};
