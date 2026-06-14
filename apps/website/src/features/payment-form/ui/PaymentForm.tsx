import React from 'react'
import './PaymentForm.scss'
import { BookingSummary } from '../../../entities/booking/'

const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/test_dRmeVc6UEaln1aj9wN4ko00'

const PaymentForm = ({ suiteData }: any) => {
    const guest = React.useMemo(() => {
        const raw = sessionStorage.getItem('booking-data')
        if (!raw) return null
        return JSON.parse(raw)
    }, [])

    const handlePay = () => {
        const params = new URLSearchParams({
            prefilled_email: guest?.guest.email ?? '',
            // Stripe Payment Links support these natively:
            // prefilled_email, prefilled_name, prefilled_promo_code
        })

        window.location.href = `${STRIPE_PAYMENT_LINK}?${params.toString()}`
    }

    return (
        <div className="payment">
            <div className="payment__content">

                <div className="book-info">
                    <div className="book-info__header">
                        <h2 className="book-info__title">Book Information</h2>
                        <div className="book-info__divider"></div>
                    </div>
                    <div className="book-info__row">
                        <div className="book-info__field">
                            <span className="book-info__label">FULL NAME</span>
                            <span className="book-info__value">
                                {guest?.guest.firstName} {guest?.guest.lastName}
                            </span>
                        </div>
                        <div className="book-info__field">
                            <span className="book-info__label">EMAIL</span>
                            <span className="book-info__value">{guest?.guest.email}</span>
                        </div>
                        <div className="book-info__field">
                            <span className="book-info__label">PHONE NUMBER</span>
                            <span className="book-info__value">{guest?.guest.phone}</span>
                        </div>
                    </div>
                </div>

                <div className="payment-form">
                    <div className="payment-form__header">
                        <h2 className="payment-form__title">Payment Details</h2>
                        <p className="payment-form__subtitle">
                            You'll be securely redirected to Stripe to complete your payment.
                        </p>
                    </div>

                    {/* Optional: show Stripe trust badge */}
                    <div className="payment-form__stripe-badge">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100" viewBox="0 0 468 222.5">
                            {/* Stripe SVG logo if desired */}
                        </svg>
                        <p>Payments secured by Stripe</p>
                    </div>
                </div>
            </div>

            <div className="payment__sidebar">
                <BookingSummary data={suiteData} />

                <div className="payment__terms">
                    <label className="payment__terms-label">
                        <input className="payment__terms-checkbox" type="checkbox" />
                        <span className="payment__terms-text">
                            By clicking this, I agree to Grand Terms & Conditions, and Privacy Policy
                        </span>
                    </label>

                    <button
                        className="payment__pay-btn"
                        onClick={handlePay}
                        type="button"
                    >
                        Pay for Booking
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PaymentForm