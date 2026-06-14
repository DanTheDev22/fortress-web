import { useState } from 'react'

export const useBookingFlow = () => {
    const [currentStep, setCurrentStep] = useState<number>(1)

    return {
        currentStep,
        goToStep: setCurrentStep,
    }
}