import React from 'react'
import BookingSummary from "../../../entities/booking/ui/BookingSummary.tsx";
import './PersonalDetailsForm.scss'
import { useForm } from "react-hook-form";

const PersonalDetailsForm = ({ onContinue, onBack, suiteData }) => {
    const {handleSubmit, register, formState: {errors}} = useForm();
    const onSubmit = values => {
        const existing = JSON.parse(sessionStorage.getItem('booking-data') || '{}')
        sessionStorage.setItem('booking-data', JSON.stringify({
            ...existing,
            guest: {
                firstName: values.firstName,
                lastName: values.lastName,
                email: values.email,
                phone: values.phone,
            }
        }))
        onContinue()
    }


    return (
        <div className="personal-details">
            <div className="personal-details__content">
                <div className="personal-details__header">
                    <h1 className="personal-details__title">Personal Details</h1>
                    <p className="personal-details__subtitle">
                        Please enter your details to secure your reservation.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="personal-details__form-wrapper">
                    <div className="personal-details__form">
                        <div className={`personal-details__field ${errors.firstName ? 'personal-details__field--error' : ''}`}>
                            <input
                                className="personal-details__input"
                                type="text"
                                placeholder="First Name"
                                {...register("firstName", {
                                    required: "Please enter First Name",
                                    minLength: { value: 2, message: "Too short" }
                                })}
                            />
                            {errors.firstName && (
                                <span className="personal-details__error">{errors.firstName.message}</span>
                            )}
                        </div>

                        <div className={`personal-details__field ${errors.lastName ? 'personal-details__field--error' : ''}`}>
                            <input
                                className="personal-details__input"
                                type="text"
                                placeholder="Last Name"
                                {...register("lastName", {
                                    required: "Please enter Last Name",
                                    minLength: { value: 2, message: "Too short" }
                                })}
                            />
                            {errors.lastName && (
                                <span className="personal-details__error">{errors.lastName.message}</span>
                            )}
                        </div>

                        <div className={`personal-details__field ${errors.email ? 'personal-details__field--error' : ''}`}>
                            <input
                                className="personal-details__input"
                                type="email"
                                placeholder="Email"
                                {...register("email", {
                                    required: "Required",
                                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" }
                                })}
                            />
                            {errors.email && (
                                <span className="personal-details__error">{errors.email.message}</span>
                            )}
                        </div>

                        <div className={`personal-details__field personal-details__field--phone ${errors.phone ? 'personal-details__field--error' : ''}`}>
                            <input
                                className="personal-details__input personal-details__input--phone"
                                type="tel"
                                placeholder="Phone Number"
                                {...register("phone", {
                                    required: "Please enter Phone Number",
                                    pattern: { value: /^\d{8,15}$/, message: "Invalid Phone Number" }
                                })}
                            />
                            {errors.phone && (
                                <span className="personal-details__error">{errors.phone.message}</span>
                            )}
                        </div>
                    </div>

                    <div className="personal-details__actions">
                    <button
                        className="personal-details__btn personal-details__btn--back"
                        onClick={() => window.location.href="http://localhost:4321/"}
                        type="button"
                    >
                        <span className="personal-details__btn-arrow">
                            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.7493 7.49944C16.9483 7.49944 17.139 7.42042 17.2797 7.27977C17.4203 7.13912 17.4993 6.94835 17.4993 6.74944C17.4993 6.55053 17.4203 6.35976 17.2797 6.21911C17.139 6.07846 16.9483 5.99944 16.7493 5.99944H7.49934V0.749438C7.49921 0.601198 7.45516 0.456322 7.37274 0.333106C7.29032 0.20989 7.17323 0.113862 7.03627 0.0571508C6.8993 0.000439644 6.74861 -0.01441 6.60321 0.0144739C6.45781 0.0433578 6.32423 0.114681 6.21934 0.219438L0.219343 6.21944C0.0788937 6.36006 3.8147e-06 6.55069 3.8147e-06 6.74944C3.8147e-06 6.94819 0.0788937 7.13881 0.219343 7.27944L6.21934 13.2794C6.32423 13.3842 6.45781 13.4555 6.60321 13.4844C6.74861 13.5133 6.8993 13.4984 7.03627 13.4417C7.17323 13.385 7.29032 13.289 7.37274 13.1658C7.45516 13.0426 7.49921 12.8977 7.49934 12.7494V7.49944H16.7493Z" fill="#B5AFAA"/>
                            </svg>
                        </span>
                        Back to Booking
                    </button>

                    <button
                        className="personal-details__btn personal-details__btn--continue"
                        type="submit"
                    >
                        Continue to Payment
                        <span className="personal-details__btn-arrow">
                            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.75 7.49944C0.551088 7.49944 0.360322 7.42042 0.21967 7.27977C0.0790175 7.13912 0 6.94835 0 6.74944C0 6.55053 0.0790175 6.35976 0.21967 6.21911C0.360322 6.07846 0.551088 5.99944 0.75 5.99944H10V0.749438C10.0001 0.601198 10.0442 0.456322 10.1266 0.333106C10.209 0.20989 10.3261 0.113862 10.4631 0.0571508C10.6 0.000439644 10.7507 -0.01441 10.8961 0.0144739C11.0415 0.0433578 11.1751 0.114681 11.28 0.219438L17.28 6.21944C17.4205 6.36006 17.4993 6.55069 17.4993 6.74944C17.4993 6.94819 17.4205 7.13881 17.28 7.27944L11.28 13.2794C11.1751 13.3842 11.0415 13.4555 10.8961 13.4844C10.7507 13.5133 10.6 13.4984 10.4631 13.4417C10.3261 13.385 10.209 13.289 10.1266 13.1658C10.0442 13.0426 10.0001 12.8977 10 12.7494V7.49944H0.75Z" fill="#F8F1ED"/>
                            </svg>
                        </span>
                    </button>
                </div>
                </form>
            </div>

            <BookingSummary data={suiteData}/>
        </div>
    );
}
export default PersonalDetailsForm
