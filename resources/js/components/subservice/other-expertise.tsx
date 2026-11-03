import { Link } from '@inertiajs/react';
import StaticBackground from '@/components/contact/static-background';

/**
 * Arrow icon — diagonal top-right arrow, matching the ESE Agency reference SVG.
 */
function ArrowIcon() {
    return (
        <svg
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            viewBox="0 0 12 12"
            style={{ enableBackground: 'new 0 0 12 12' } as React.CSSProperties}
        >
            <polygon
                fill="currentColor"
                points="2.8,1.5 2.8,2.9 8.2,2.9 1.5,9.6 2.4,10.5 9.2,3.7 9.2,9.5 10.5,9.5 10.5,1.5"
            />
        </svg>
    );
}

const ALL_EXPERTISE = [
    {
        slug: 'campaigning',
        title: 'Campaigning',
        to: '/expertise/campaigning',
        img: 'https://cdn.prod.website-files.com/651d15fb8f27f4a03c14ae8e/695e471fe749f0b344819290_ese-expertise-bw-campaigning-2.png',
        alt: 'A TV displaying a man',
    },
    {
        slug: 'social-media',
        title: 'Social Media',
        to: '/expertise/social-media',
        img: 'https://cdn.prod.website-files.com/651d15fb8f27f4a03c14ae8e/695e444a46683f5737d37a47_ese-expertise-bw-content-marketing-2.png',
        alt: 'A smartphone mockup displays a TikTok where a man is speaking',
    },
    {
        slug: 'branding-design',
        title: 'Branding & Design',
        to: '/expertise/branding-design',
        img: 'https://cdn.prod.website-files.com/651d15fb8f27f4a03c14ae8e/696550b34c80f49092a74999_ese-expertise-bw-branding-2.png',
        alt: 'Floating business cards',
    },
    {
        slug: 'employer-branding',
        title: 'Employer Branding',
        to: '/expertise/employer-branding',
        img: 'https://cdn.prod.website-files.com/651d15fb8f27f4a03c14ae8e/653153f144a80d5d49e8da3b_ese-expertise-bw-strategy.png',
        alt: 'Tablet computer with handwritten notes lies on a stone',
    },
    {
        slug: 'websites',
        title: 'Websites',
        to: '/expertise/websites',
        img: 'https://cdn.prod.website-files.com/651d15fb8f27f4a03c14ae8e/65ba758f3e8ed70afcfd351a_ese-expertise-bw-webseiten2.png',
        alt: 'A notebook mockup displaying a website',
    },
];

interface OtherExpertiseProps {
    currentSlug?: string;
}

/**
 * OtherExpertise — exact replica of the ESE Agency "Other expertise" section.
 *
 * Layout:
 * - .lay__block.rows-60: flex column with 60px gap
 * - .utl__h2.mw-540: heading at 50px, letter-spacing -0.04em, max-width 540px
 * - .ang-next__collection-wrapper: 2-column grid with 10px gap
 * - .ang-next__link: card with #18182E bg, 4px border-radius, min-height 20vw,
 *   containing text-wrapper (60% width, left-padded) and image-wrapper (55% width, absolute right)
 * - .utl__button.mobile-tiny: pill button with overflow text-slide hover animation
 */
export default function OtherExpertise({ currentSlug }: OtherExpertiseProps) {
    const displayItems = currentSlug
        ? ALL_EXPERTISE.filter((item) => item.slug !== currentSlug).slice(0, 4)
        : ALL_EXPERTISE.slice(0, 4);

    return (
        <div className="lay__block rows-60 relative z-10 flex flex-col gap-[30px] sm:gap-[60px]">
            {/* Section Heading */}
            <h2
                cb-textreveal-trigger="50"
                cb-textreveal-element="text"
                className="utl__h2 mw-540 w-full max-w-[540px] text-[30px] font-normal leading-none tracking-[-0.04em] text-white sm:text-[40px] lg:text-[50px]"
            >
                Other expertise
            </h2>

            {/* 2-Column Collection Grid */}
            <div className="ang-next__collection-container">
                <div
                    role="list"
                    className="ang-next__collection-wrapper grid grid-cols-1 gap-[10px] md:grid-cols-2"
                >
                    {displayItems.map((item) => (
                        <div
                            key={item.slug}
                            cb-indexing-group="next-expertise"
                            cb-scrollreveal-element="wrapper"
                            role="listitem"
                            className="ang-next__collection-item"
                        >
                            <Link
                                cb-scrollreveal-element="item"
                                href={item.to}
                                className="ang-next__link group relative flex min-h-[40vw] w-full items-stretch overflow-hidden rounded-[4px] bg-[#0a0a0a] no-underline transition-colors duration-300 hover:bg-[#111] md:min-h-[20vw]"
                            >
                                {/* TV Static grain background */}
                                <StaticBackground />
                                {/* Inset subtle shadow border */}
                                <div
                                    className="pointer-events-none absolute inset-0 z-20 rounded-[4px]"
                                    style={{
                                        boxShadow:
                                            'inset 0 1px 2px 0 hsla(0,0%,100%,.06), inset 0 0 0 1px hsla(0,0%,100%,.04)',
                                    }}
                                />

                                {/* Text Wrapper (left 60%) */}
                                <div className="ang-next__text-wrapper relative z-10 flex w-[60%] flex-col items-start justify-center gap-5 py-[30px] pl-[30px] pr-4 text-left sm:py-[50px] sm:pl-[40px] lg:pl-[50px]">
                                    <h4 className="ang-next__heading text-[8vw] font-normal leading-none tracking-[-0.05em] text-white sm:text-[35px] lg:text-[40px]">
                                        {item.title}
                                    </h4>

                                    {/* Pill Button with slide-up hover */}
                                    <div
                                        cb-button-style="default-multiply"
                                        className="utl__button mobile-tiny group/btn relative flex h-[35px] min-h-[35px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-5 text-white sm:h-[50px] sm:min-h-[50px] sm:px-6"
                                    >
                                        {/* Button BG */}
                                        <div className="utl__button__bg absolute inset-0 z-[2] rounded-full bg-white/10 transition-all duration-300 ease-[cubic-bezier(.165,.84,.44,1)] group-hover/btn:bg-white/20" />

                                        {/* Text container with dual text wrappers for slide animation */}
                                        <div className="utl__button__text-container relative z-10 flex flex-col items-stretch overflow-hidden">
                                            {/* Primary (visible) text */}
                                            <div className="utl__button__text-wrapper flex items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(.165,.84,.44,1)] group-hover/btn:-translate-y-full">
                                                <div className="utl__button__text whitespace-nowrap text-[12px] font-normal sm:text-[14px]">
                                                    Learn more
                                                </div>
                                                <div className="utl__button__icon flex h-[0.8em] w-[0.8em] items-center justify-center">
                                                    <ArrowIcon />
                                                </div>
                                            </div>
                                            {/* Secondary (slides up on hover) text */}
                                            <div className="utl__button__text-wrapper absolute top-full flex items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(.165,.84,.44,1)] group-hover/btn:-translate-y-full">
                                                <div className="utl__button__text whitespace-nowrap text-[12px] font-normal sm:text-[14px]">
                                                    Learn more
                                                </div>
                                                <div className="utl__button__icon flex h-[0.8em] w-[0.8em] items-center justify-center">
                                                    <ArrowIcon />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Image Wrapper (right 55%, absolute positioned) */}
                                <div className="ang-next__img-wrapper absolute inset-y-0 right-0 w-[55%]">
                                    <img
                                        loading="lazy"
                                        alt={item.alt}
                                        src={item.img}
                                        className="ang-next__img absolute inset-0 h-full w-full object-cover object-[0%_0%]"
                                    />
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
