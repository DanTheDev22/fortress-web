import React from 'react'
import './StepIndicator.scss'

const StepIndicator = ({ currentStep }) => {
    const steps = [
        { number: "01", label: "PERSONAL DETAILS" },
        { number: "02", label: "PAYMENT" },
        { number: "03", label: "COMPLETE" },
    ];


    return (
        <nav className="step-indicator">
            {steps.map((step, index) => {
                const stepNum = index + 1;
                const isCompleted = currentStep > stepNum;
                const isActive = currentStep === stepNum;

                return (
                    <React.Fragment key={step.number}>
                        <div
                            className={`step-indicator__step
                ${isCompleted ? "step-indicator__step--completed" : ""}
                ${isActive ? "step-indicator__step--active" : ""}
              `}
                        >
                            <div className="step-indicator__circle">
                                {isCompleted ? (
                                    <span className="step-indicator__check">
                                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M15.9166 29.9999L6.41663 20.4999L8.79163 18.1249L15.9166 25.2499L31.2083 9.95825L33.5833 12.3333L15.9166 29.9999Z" fill="#B5AFAA"/>
                                        </svg>
                                    </span>
                                ) : (
                                    <span className="step-indicator__number">{step.number}</span>
                                )}
                            </div>
                            <span className="step-indicator__label">{step.label}</span>
                        </div>

                        {index < steps.length - 1 && (
                            <div
                                className={`step-indicator__connector
                  ${isCompleted ? "step-indicator__connector--completed" : ""}
                `}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};
export default StepIndicator
