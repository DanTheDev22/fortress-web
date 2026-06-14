import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Thumbs, EffectFade } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { ArrowPrevIcon, ArrowNextIcon } from './suiteModalsIcons'

interface SuiteGalleryProps {
    images:          string[]
    suiteName:       string
    thumbsSwiper:    SwiperType | null
    mainSwiperRef:   React.MutableRefObject<SwiperType | null>
    onThumbsSwiper:  (swiper: SwiperType) => void
}

export const SuiteGallery: React.FC<SuiteGalleryProps> = ({
                                                              images,
                                                              suiteName,
                                                              thumbsSwiper,
                                                              mainSwiperRef,
                                                              onThumbsSwiper,
                                                          }) => {
    const resolvedThumbsSwiper =
        thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null

    return (
        <div className="suite-modal__gallery">
            <div className="suite-modal__main-image-wrap">
                <Swiper
                    modules={[Thumbs, EffectFade]}
                    effect="fade"
                    thumbs={{ swiper: resolvedThumbsSwiper }}
                    onSwiper={(swiper) => { mainSwiperRef.current = swiper }}
                    className="suite-modal__main-swiper"
                    loop={images.length > 1}
                >
                    {images.map((src, i) => (
                        <SwiperSlide key={i}>
                            <img
                                src={src}
                                alt={`${suiteName} — image ${i + 1}`}
                                className="suite-modal__main-image"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="suite-modal__thumbs-row">
                <button
                    className="suite-modal__arrow suite-modal__arrow--prev"
                    onClick={() => mainSwiperRef.current?.slidePrev()}
                    aria-label="Previous image"
                >
                    <ArrowPrevIcon />
                </button>

                <Swiper
                    modules={[Thumbs]}
                    onSwiper={onThumbsSwiper}
                    slidesPerView={4}
                    spaceBetween={8}
                    watchSlidesProgress
                    className="suite-modal__thumbs"
                >
                    {images.map((src, i) => (
                        <SwiperSlide key={i}>
                            <img
                                src={src}
                                alt={`${suiteName} thumbnail ${i + 1}`}
                                className="suite-modal__thumb"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <button
                    className="suite-modal__arrow suite-modal__arrow--next"
                    onClick={() => mainSwiperRef.current?.slideNext()}
                    aria-label="Next image"
                >
                    <ArrowNextIcon />
                </button>
            </div>
        </div>
    )
}