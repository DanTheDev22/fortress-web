import React from 'react'
import { CloseIcon } from './suiteModalsIcons'

interface SuiteInfoProps {
    name:        string
    description: string
    capacity:    string
    amenities:   string[]
    onClose:     () => void
    onReserve:   () => void
}

export const SuiteInfo: React.FC<SuiteInfoProps> = ({
                                                        name,
                                                        description,
                                                        capacity,
                                                        amenities,
                                                        onClose,
                                                        onReserve,
                                                    }) => (
    <div className="suite-modal__info">
        <div className="suite-modal__info-header">
            <h2 className="suite-modal__name">{name}</h2>
            <button onClick={onClose} className="suite-modal__close" aria-label="Close modal">
                <CloseIcon />
            </button>
        </div>

        <div className="suite-modal__divider" />

        <p className="suite-modal__description">{description}</p>

        <div className="suite-modal__section">
            <span className="suite-modal__label">MAX CAPACITY</span>
            <p className="suite-modal__capacity">
                <strong>{capacity.padStart(2, '0')}</strong> Adults
            </p>
        </div>

        <div className="suite-modal__section">
            <span className="suite-modal__label">AMENITIES</span>
            <ul className="suite-modal__amenities">
                {amenities.map((amenity, i) => (
                    <li key={i}>{amenity}</li>
                ))}
            </ul>
        </div>

        <button className="suite-modal__cta" onClick={onReserve}>
            RESERVE THIS SUITE
        </button>
    </div>
)