import { useState, useRef, useEffect } from 'react';
import type { ServiceOffer } from '@/data/services';

interface ServiceOffersProps {
    label?: string;
    offers?: (string | ServiceOffer)[];
}

interface AccordionItemProps {
    title: string;
    description?: string;
    isOpen: boolean;
    onToggle: () => void;
}

function AccordionRow({
    title,
    description,
    isOpen,
    onToggle,
}: AccordionItemProps) {
    const [isHovered, setIsHovered] = useState(false);
    const bodyRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        if (!bodyRef.current) return;
        setHeight(isOpen ? bodyRef.current.scrollHeight : 0);
    }, [isOpen]);

    const activeOrHovered = isHovered || isOpen;

    return (
        <div
            cb-dd-element="item"
            role="listitem"
            className={`utl-dd__collection-item relative border-b border-white/15 transition-colors duration-300 last:border-b-0 ${
                isOpen ? 'dd-open' : ''
            }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Hover Background Layer */}
            <div
                className="utl-dd__hover pointer-events-none absolute inset-x-0 bottom-0 bg-[#1f1f1f] transition-[height] duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                style={{ height: activeOrHovered ? '100%' : '0%' }}
            />

            {/* Accordion Trigger Button */}
            <button
                type="button"
                cb-dd-element="button"
                onClick={onToggle}
                className="utl-dd__button group relative z-10 flex w-full cursor-pointer items-center justify-between py-8 text-left transition-all duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                style={{
                    paddingLeft: activeOrHovered ? '30px' : '0px',
                    paddingRight: activeOrHovered ? '30px' : '0px',
                }}
                aria-expanded={isOpen}
            >
                {/* Heading */}
                <h4 className="utl-dd__heading relative z-10 flex-1 text-[28px] font-normal leading-none tracking-[-0.05em] text-white sm:text-[36px]">
                    {title}
                </h4>

                {/* Circular Icon with hover/open white fill */}
                <div
                    className={`utl-dd__icon relative z-10 ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/12 transition-colors duration-300 ${
                        activeOrHovered ? 'text-black' : 'text-white'
                    }`}
                >
                    <div
                        className="utl-dd__icon-embed relative z-10 flex h-3 w-3 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                        style={{
                            transform: isOpen ? 'scaleY(-1)' : 'scaleY(1)',
                        }}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                        >
                            <path d="M6 2v7" />
                            <path d="M3 6l3 3 3-3" strokeLinejoin="round" />
                        </svg>
                    </div>

                    {/* White circular background fill on hover or open */}
                    <div
                        className="utl-dd__icon-bg pointer-events-none absolute inset-0 rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                        style={{
                            opacity: activeOrHovered ? 1 : 0,
                            transform: activeOrHovered ? 'scale(1)' : 'scale(0.7)',
                        }}
                    />
                </div>
            </button>

            {/* Expandable Description Content */}
            <div
                cb-dd-element="list"
                className="utl-dd__list relative z-10 overflow-hidden bg-[#1f1f1f] transition-[height] duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                style={{ height: `${height}px` }}
            >
                <div
                    ref={bodyRef}
                    className="utl-dd__list__wrapper px-5 pb-8 sm:px-[30px]"
                >
                    <div className="utl__paragraph text-left text-[18px] font-light leading-relaxed text-white/80 sm:text-[20px]">
                        {description ||
                            `We bring tailored strategy and complete technical precision to ${title.toLowerCase()}.`}
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * ServiceOffers — Section 3: "What we offer"
 *
 * Exact replica of the ESE Agency accordion:
 * - 12-column CSS grid (.utl__grid)
 * - Left column (.utl__side-heading): 5 cols desktop, 3 cols tablet, 12 cols mobile
 * - Right column (.utl-dd__collection-container): 7 cols desktop, 9 cols tablet, 12 cols mobile
 * - Interactive accordion with expanding #1f1f1f background, arrow flip, and padding expansion
 */
export default function ServiceOffers({
    label = 'What we offer',
    offers = [],
}: ServiceOffersProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const normalizedOffers: ServiceOffer[] = offers.map((o) =>
        typeof o === 'string' ? { title: o } : o,
    );

    return (
        <div className="utl__grid relative z-10 grid w-full grid-cols-12 gap-5">
            {/* Left side heading */}
            <h3 className="utl__side-heading col-span-12 text-[16px] font-normal leading-[1.1] text-white md:col-span-3 lg:col-span-5">
                {label}
            </h3>

            {/* Right accordion collection */}
            <div
                data-barba-prevent="all"
                className="utl-dd__collection-container col-span-12 w-full md:col-span-9 lg:col-span-7"
            >
                <div
                    role="list"
                    className="utl-dd__collection-wrapper flex w-full flex-col"
                >
                    {normalizedOffers.map((offer, index) => (
                        <AccordionRow
                            key={offer.title}
                            title={offer.title}
                            description={offer.description}
                            isOpen={openIndex === index}
                            onToggle={() =>
                                setOpenIndex(openIndex === index ? null : index)
                            }
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
