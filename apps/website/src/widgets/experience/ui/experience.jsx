import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './experience.scss'

gsap.registerPlugin(ScrollTrigger)

const IMAGES = [
    { id: 'img1', ref: 'img1Ref', loading: 'lazy',  src: '/images/experience-1.webp', alt: 'Luxury hotel coastal view',  className: 'experience__image--primary',   from: { x: 100 } },
    { id: 'img2', ref: 'img2Ref', loading: 'lazy', src: '/images/experience-2.webp', alt: 'Luxury hotel architecture', className: 'experience__image--secondary',  from: { x: -100 } },
]

const fadeFromY = (target, y, duration, position) =>
    [target, { opacity: 0, y }, { opacity: 1, y: 0, duration, ease: 'power3.out' }, position]

const fadeFromX = (target, x) =>
    [target, { opacity: 0, x }, { opacity: 1, x: 0, duration: 1.5, ease: 'power3.out' }]

const Experience = () => {
    const sectionRef  = useRef(null)
    const titleRef    = useRef(null)
    const subtitleRef = useRef(null)
    const imgRefs     = useRef([])

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
            },
        })

        imgRefs.current.forEach((img, i) => {
            tl.fromTo(...fadeFromX(img, IMAGES[i].from.x))
        })

        tl.fromTo(...fadeFromY(titleRef.current,    40, 1.2, '-=0.8'))
        tl.fromTo(...fadeFromY(subtitleRef.current, 30, 1.0, '-=0.6'))

        return () => tl.kill()
    }, [])

    return (
        <section ref={sectionRef} className="experience section">
            <div className="experience__content">
                <div className="experience__text">
                    <h1 ref={titleRef} className="experience__title">
                        Silence, shaped by the sea.
                    </h1>
                    <br />
                    <p ref={subtitleRef} className="experience__subtitle">
                        A retreat carved into Mallorca's southern coast.
                    </p>
                </div>

                {IMAGES.map(({ id, src, alt, className, loading }, i) => (
                    <img
                        key={id}
                        id={id}
                        ref={el => (imgRefs.current[i] = el)}
                        src={src}
                        alt={alt}
                        loading="lazy"
                        className={`experience__image ${className}`}
                    />
                ))}
            </div>
        </section>
    )
}

export default Experience