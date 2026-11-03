import { useEffect, useRef } from 'react';

interface ServiceHeroProps {
    title?: string;
    label?: string;
    ticker?: string;
    bgImage?: string;
    duration?: number;
}

/**
 * ServiceHero — exact replica of the ESE Agency CMS Expertise hero section.
 *
 * Structure:
 * - .cms-ang__hero__section (height: 160svh)
 * - .cms-ang__hero__img-wrapper (height: 120svh, with parallax & bottom gradient)
 * - .hh2-heading__wrapper (height: 100svh, pinned to top, bottom-aligned preheading & ticker)
 * - Edge-to-edge marquee ticker with seamless left/right entry and exit masks.
 */
export default function ServiceHero({
    title = 'Websites',
    label,
    ticker,
    bgImage,
    duration = 60,
}: ServiceHeroProps) {
    const preheadingText = label || title;
    const tickerText =
        ticker || `${title} – Strategy – Design – Development – `;

    const imgRef = useRef<HTMLImageElement>(null);
    const scrollmoveRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;

            // Parallax shift for hero image
            if (imgRef.current) {
                imgRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
            }

            // Subtle scroll drift for the horizontal marquee
            if (scrollmoveRef.current) {
                scrollmoveRef.current.style.transform = `translate3d(${-y * 0.2}px, 0, 0)`;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div
            cb-imageload-element="hero"
            cb-parallax-element="work-hero"
            cb-parallax-start="fully visible"
            className="cms-ang__hero__section relative h-[160svh] w-full overflow-hidden bg-black select-none"
        >
            {/* Parallax Hero Image Wrapper (120svh) */}
            <div
                cb-parallax-target="image"
                className="cms-ang__hero__img-wrapper absolute inset-x-0 top-0 h-[120svh] overflow-hidden"
            >
                {bgImage ? (
                    <img
                        ref={imgRef}
                        loading="lazy"
                        alt={title}
                        src={bgImage}
                        draggable={false}
                        className="cms-ang__hero__img absolute inset-0 h-full w-full object-cover object-[50%_0%] will-change-transform"
                    />
                ) : (
                    <div className="absolute inset-0 bg-[#0c0c0c]" />
                )}

                {/* Bottom gradient fade into pure black (20svh) */}
                <div
                    className="cms-ang__hero__gradient absolute inset-x-0 bottom-0 z-[5] h-[20svh] pointer-events-none"
                    style={{
                        backgroundImage:
                            'linear-gradient(to bottom, rgba(0, 0, 0, 0), #000000)',
                    }}
                />
            </div>

            {/* Heading Wrapper (100svh pinned to top, content aligned to bottom) */}
            <div className="hh2-heading__wrapper pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[100svh] flex-col justify-end overflow-hidden pb-10 sm:pb-12 lg:pb-[60px]">
                {/* Preheading ("Websites") aligned with standard container padding */}
                <div className="mx-auto w-full max-w-[2000px] px-5 sm:px-10 lg:px-[60px]">
                    <div
                        cb-textreveal-element="text"
                        className="hh2-heading__h3-wrapper mb-[2vw] flex w-full justify-between"
                    >
                        <h1 className="ang__preheading text-[22px] font-normal leading-none tracking-[-0.03em] text-[#ffffff]">
                            {preheadingText}
                        </h1>
                    </div>
                </div>

                {/* Infinite horizontal marquee ticker:
                    Full-bleed across the entire screen with left & right gradient fade masks
                    giving the impression of text entering from the right and disappearing inside the screen on the left */}
                <div
                    data-scroll-speed="1"
                    data-scroll="true"
                    data-scroll-direction="horizontal"
                    className="hh2-heading__h1-wrapper relative w-full overflow-hidden"
                    style={{
                        maskImage:
                            'linear-gradient(to right, transparent 0%, black 5vw, black 95vw, transparent 100%)',
                        WebkitMaskImage:
                            'linear-gradient(to right, transparent 0%, black 5vw, black 95vw, transparent 100%)',
                    }}
                >
                    <div
                        ref={scrollmoveRef}
                        className="hh2-heading__h1-scrollmove flex w-full overflow-hidden will-change-transform"
                    >
                        <div
                            cb-textreveal-element="text"
                            className="hh2-heading__h1-dummy flex w-max animate-marquee items-center will-change-transform"
                            style={{ animationDuration: `${duration}s` }}
                        >
                            <span className="hh2-heading__h1 ang-heading shrink-0 text-[clamp(60px,14vw,180px)] font-medium leading-none tracking-[-0.05em] text-white whitespace-nowrap pr-[0.25em]">
                                {tickerText}
                            </span>
                            <span
                                aria-hidden="true"
                                className="hh2-heading__h1 ang-heading shrink-0 text-[clamp(60px,14vw,180px)] font-medium leading-none tracking-[-0.05em] text-white whitespace-nowrap pr-[0.25em]"
                            >
                                {tickerText}
                            </span>
                            <span
                                aria-hidden="true"
                                className="hh2-heading__h1 ang-heading shrink-0 text-[clamp(60px,14vw,180px)] font-medium leading-none tracking-[-0.05em] text-white whitespace-nowrap pr-[0.25em]"
                            >
                                {tickerText}
                            </span>
                            <span
                                aria-hidden="true"
                                className="hh2-heading__h1 ang-heading shrink-0 text-[clamp(60px,14vw,180px)] font-medium leading-none tracking-[-0.05em] text-white whitespace-nowrap pr-[0.25em]"
                            >
                                {tickerText}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
