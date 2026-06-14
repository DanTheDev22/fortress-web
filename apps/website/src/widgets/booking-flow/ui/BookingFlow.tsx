import React from 'react'
import { StepIndicator }       from '@/shared/stepIndicator'
import { PersonalDetailsForm } from '@/features/personal-details-form'
import { PaymentForm }         from '@/features/payment-form'
import { ConfirmationCard }    from '@/shared/confirmationCard'
import { useBookingFlow }      from './useBookingFlow.ts'
import './bookingFlow.scss'

const BookingFlow = () => {
    const { currentStep, goToStep } = useBookingFlow()

    const bookingData = React.useMemo(() => {
        try {
            const raw = sessionStorage.getItem('booking-data')
            if (!raw) return null
            const parsed = JSON.parse(raw)
            return {
                ...parsed,
                checkIn:  new Date(parsed.checkIn),   // strings → real Dates
                checkOut: new Date(parsed.checkOut),
            }
        } catch {
            return null
        }
    }, [])

    return (
        <div className="booking-flow container">
            <header className="booking-flow__header">
                <button
                    className={`booking-flow__cancel-btn ${currentStep === 3 ? 'booking-flow__cancel-btn--disabled' : ''}`}
                    disabled={currentStep === 3}
                    type="button"
                    onClick={() => window.location.href="http://localhost:4321/"}
                >
                    Cancel My Booking
                </button>
            </header>

            <StepIndicator currentStep={currentStep} />

            <main className="booking-flow__main">
                {currentStep === 1 && (
                    <PersonalDetailsForm
                        onContinue={() => goToStep(2)}
                        onBack={() => {}}
                        suiteData={bookingData}
                    />
                )}
                {currentStep === 2 && (
                    <PaymentForm
                        onPay={() => goToStep(3)}
                        suiteData={bookingData}
                    />
                )}
                {currentStep === 3 && (
                    <ConfirmationCard/>
                )}
            </main>
        </div>
    )
}

export default BookingFlow