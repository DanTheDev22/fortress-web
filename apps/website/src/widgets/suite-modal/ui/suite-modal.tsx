import React from 'react'
import 'swiper/css'
import 'swiper/css/thumbs'
import 'swiper/css/effect-fade'
import './suite-modal.scss'

import { useSuiteModal }  from './useSuiteModal'
import { SuiteGallery }   from './suiteGallery'
import { SuiteInfo }      from './suiteInfo'

const SuiteModal: React.FC = () => {
    const {
        mounted,
        visible,
        suite,
        thumbsSwiper,
        mainSwiperRef,
        setThumbsSwiper,
        handleClose,
        handleReserve,
    } = useSuiteModal()

    if (!mounted || !suite) return null

    return (
        <div
            className={`suite-modal-backdrop ${visible ? 'is-open' : ''}`}
            onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
        >
            <div className="suite-modal">
                <SuiteGallery
                    images={suite.images}
                    suiteName={suite.name}
                    thumbsSwiper={thumbsSwiper}
                    mainSwiperRef={mainSwiperRef}
                    onThumbsSwiper={setThumbsSwiper}
                />
                <SuiteInfo
                    name={suite.name}
                    description={suite.description}
                    capacity={suite.capacity}
                    amenities={suite.amenities}
                    onClose={handleClose}
                    onReserve={handleReserve}
                />
            </div>
        </div>
    )
}

export default SuiteModal