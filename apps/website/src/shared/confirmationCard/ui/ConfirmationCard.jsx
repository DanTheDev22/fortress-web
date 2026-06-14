import React from 'react'
import './ConfirmationCard.scss'

const ConfirmationCard = () => {
    const params = new URLSearchParams(window.location.search)
    const status = params.get('redirect_status')

    if (status !== 'succeeded') {
        return <div>Payment failed — please try again.</div>
    }

    const raw = sessionStorage.getItem('booking-data')
    const guest = raw ? JSON.parse(raw) : null

    return (
        <div className="confirmation">
            <div className="confirmation__card">
                <div className="confirmation__icon-wrapper">
                    <span className="confirmation__icon">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.9166 29.9999L6.41663 20.4999L8.79163 18.1249L15.9166 25.2499L31.2083 9.95825L33.5833 12.3333L15.9166 29.9999Z" fill="#B5AFAA"/>
                        </svg>
                    </span>
                </div>

                <div class="confirmation__text">
                    <h1 className="confirmation__title">Booking Confirmed</h1>
                    <p className="confirmation__message">
                        Thank you, your booking is confirmed
                        <br />
                        A confirmation email with all the details has been sent to your inbox.
                    </p>
                </div>

                <div className="confirmation__details">
                    <div className="confirmation__detail-group">
                        <span className="confirmation__detail-label">BOOKING REFERENCE</span>
                        <span className="confirmation__detail-value confirmation__detail-value--highlight">
            FRT-4124548
          </span>
                    </div>

                    <div className="confirmation__detail-divider" />

                    <div className="confirmation__detail-group">
                        <span className="confirmation__detail-label">CHECK-IN</span>
                        <span className="confirmation__detail-value">{guest.suite.checkIn}</span>
                    </div>

                    <div className="confirmation__detail-divider" />

                    <div className="confirmation__detail-group">
                        <span className="confirmation__detail-label">CHECK-OUT</span>
                        <span className="confirmation__detail-value">{guest.suite.checkOut}</span>
                    </div>
                </div>

                <button
                    className="confirmation__return-btn"
                    // onClick={onReturnHome}
                    type="button"
                >
                    Return to Homepage
                </button>


                <p className="confirmation__footer">
                    Safe travels. We look forward to welcoming you to The Fortress.
                </p>
            </div>
        </div>
    );
}
export default ConfirmationCard
