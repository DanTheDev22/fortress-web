import React from 'react'
import './guestModal.scss'


const GuestModal = (props) => {

    const {rooms,adults,onChangeAdults,onChangeRooms} = props

    return (
        <div className="guest-modal">
            <div className="guest-modal__row">
                <p className="guest-modal__label">Rooms</p>
                <div className="guest-modal__controls">
                    <button
                        className="guest-modal__btn"
                        onClick={() => onChangeRooms(rooms + 1)}
                        disabled={rooms === 3}
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_160_109)">
                                <path d="M12.6666 8.66537H8.66665V12.6654H7.33331V8.66537H3.33331V7.33203H7.33331V3.33203H8.66665V7.33203H12.6666V8.66537Z" fill="#E6E6E6"/>
                                <circle cx="8" cy="8" r="7" stroke="#F8F1ED" stroke-opacity="0.4" stroke-width="2"/>
                            </g>
                            <defs>
                                <clipPath id="clip0_160_109">
                                    <rect width="16" height="16" fill="white"/>
                                </clipPath>
                            </defs>
                        </svg>
                    </button>

                    <span className="guest-modal__value">{rooms}</span>

                    <button
                        className="guest-modal__btn"
                        onClick={() => onChangeRooms(rooms - 1)}
                        disabled={rooms === 1}
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_160_107)">
                                <path d="M12.6666 8.66536H3.33331V7.33203H12.6666V8.66536Z" fill="#E6E6E6"/>
                                <circle cx="8" cy="8" r="7" stroke="#F8F1ED" stroke-opacity="0.4" stroke-width="2"/>
                            </g>
                            <defs>
                                <clipPath id="clip0_160_107">
                                    <rect width="16" height="16" fill="white"/>
                                </clipPath>
                            </defs>
                        </svg>
                    </button>
                </div>
            </div>
            <div className="guest-modal__row">
                <p className="guest-modal__label">Adults</p>
                <div className="guest-modal__controls">
                    <button
                        className="guest-modal__btn guest-modal__btn--increment"
                        onClick={() => onChangeAdults(adults + 1)}
                        disabled={adults === 6}
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_160_109)">
                                <path d="M12.6666 8.66537H8.66665V12.6654H7.33331V8.66537H3.33331V7.33203H7.33331V3.33203H8.66665V7.33203H12.6666V8.66537Z" fill="#E6E6E6"/>
                                <circle cx="8" cy="8" r="7" stroke="#F8F1ED" stroke-opacity="0.4" stroke-width="2"/>
                            </g>
                            <defs>
                                <clipPath id="clip0_160_109">
                                    <rect width="16" height="16" fill="white"/>
                                </clipPath>
                            </defs>
                        </svg>
                    </button>
                    <span className="guest-modal__value">{adults}</span>
                    <button
                        className="guest-modal__btn guest-modal__btn--decrement"
                        onClick={() => onChangeAdults(adults - 1)}
                        disabled={adults === 1}
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_160_107)">
                                <path d="M12.6666 8.66536H3.33331V7.33203H12.6666V8.66536Z" fill="#E6E6E6"/>
                                <circle cx="8" cy="8" r="7" stroke="#F8F1ED" stroke-opacity="0.4" stroke-width="2"/>
                            </g>
                            <defs>
                                <clipPath id="clip0_160_107">
                                    <rect width="16" height="16" fill="white"/>
                                </clipPath>
                            </defs>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
export default GuestModal
