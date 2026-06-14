import React from 'react'
import type { Swiper as SwiperType } from 'swiper'

interface SuiteData {
    name:        string
    description: string
    capacity:    string
    amenities:   string[]
    images:      string[]
}

interface UseSuiteModalReturn {
    mounted:      boolean
    visible:      boolean
    suite:        SuiteData | null
    thumbsSwiper: SwiperType | null
    mainSwiperRef: React.MutableRefObject<SwiperType | null>
    setThumbsSwiper: (swiper: SwiperType | null) => void
        handleClose:  () => void
        handleReserve: () => void
}

export function useSuiteModal(): UseSuiteModalReturn {
    const [mounted, setMounted]           = React.useState<boolean>(false)
    const [visible, setVisible]           = React.useState<boolean>(false)
    const [suite, setSuite]               = React.useState<SuiteData | null>(null)
    const [thumbsSwiper, setThumbsSwiper] = React.useState<SwiperType | null>(null)
    const mainSwiperRef                   = React.useRef<SwiperType | null>(null)

    React.useEffect(() => {
        const handler = (e: Event) => {
            const data = (e as CustomEvent<SuiteData>).detail
            setSuite(data)
            setMounted(true)
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setVisible(true))
            })
        }
        window.addEventListener('open-suite-modal', handler)
        return () => window.removeEventListener('open-suite-modal', handler)
    }, [])

    const handleClose = (): void => {
        setVisible(false)
        setTimeout(() => {
            setMounted(false)
            setSuite(null)
            setThumbsSwiper(null)
        }, 400)
    }

    const handleReserve = (): void => {
        if (!suite) return
        sessionStorage.setItem('selected-suite', JSON.stringify(suite))
        handleClose()
        document
            .querySelector('.booking__bar')
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent('preselect-suite', { detail: suite }))
        }, 400)
    }

    return {
        mounted,
        visible,
        suite,
        thumbsSwiper,
        mainSwiperRef,
        setThumbsSwiper,
        handleClose,
        handleReserve,
    }
}