interface ServiceIntroProps {
    label?: string;
    text: string;
}

/**
 * ServiceIntro — Section 2: "Why us"
 *
 * Exact replica of the ESE Agency layout:
 * - 12-column CSS grid (.utl__grid)
 * - Left column (.utl__side-heading): 5 cols desktop, 3 cols tablet, 12 cols mobile
 * - Right column (.utl__grid-block): 7 cols desktop, 9 cols tablet, 12 cols mobile
 * - Typography: 16px label (normal weight, line-height 1.1), 22px paragraph (light weight, line-height 1.3)
 */
export default function ServiceIntro({
    label = 'Why us',
    text,
}: ServiceIntroProps) {
    return (
        <div
            cb-textreveal-style="hero-paragraph"
            cb-textreveal-element="text"
            className="utl__grid relative z-10 grid w-full grid-cols-12 gap-5"
        >
            {/* Left side heading */}
            <h3 className="utl__side-heading col-span-12 text-[16px] font-normal leading-[1.1] text-white md:col-span-3 lg:col-span-5">
                {label}
            </h3>

            {/* Right grid block with lead paragraph */}
            <div className="utl__grid-block col-span-12 md:col-span-9 lg:col-span-7">
                <p className="utl__paragraph w-full text-left text-[18px] font-light leading-[1.3] text-white/90 sm:text-[22px]">
                    {text}
                </p>
            </div>
        </div>
    );
}
