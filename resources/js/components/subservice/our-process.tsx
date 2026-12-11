import { useEffect, useRef, useState } from 'react';

const PROXY = 'https://wsrv.nl/?url=';

export type ProcessStep = {
    num?: string;
    title: string;
    description: string;
    img?: string;
};

const DEFAULT_IMAGES = [
    PROXY +
        encodeURIComponent(
            'i.pinimg.com/1200x/97/86/c7/9786c75cf0594852c0097f263268f1b9.jpg',
        ),
    PROXY +
        encodeURIComponent(
            'i.pinimg.com/1200x/3d/2e/90/3d2e90b8d9f0f2212c4bb0d4cb00d1ab.jpg',
        ),
    PROXY +
        encodeURIComponent(
            'i.pinimg.com/1200x/a7/2c/6b/a72c6b401485df6e19218348f3fb2130.jpg',
        ),
    PROXY +
        encodeURIComponent(
            'i.pinimg.com/1200x/86/d7/70/86d77085718d949e7052ecc12a0d6114.jpg',
        ),
    PROXY +
        encodeURIComponent(
            'i.pinimg.com/736x/e8/89/cc/e889ccd45a9edd0642d42b53b6d597d0.jpg',
        ),
];

const DEFAULT_ITEMS: ProcessStep[] = [
    {
        num: '01',
        title: 'Discovery & Research',
        description:
            'We dive deep into your brand, audience, and market landscape to uncover key insights and define clear objectives for the project.',
        img: DEFAULT_IMAGES[0],
    },
    {
        num: '02',
        title: 'Strategy & Concept',
        description:
            'We translate insights into a sharp strategic direction and creative concept that sets your brand apart and resonates with your audience.',
        img: DEFAULT_IMAGES[1],
    },
    {
        num: '03',
        title: 'Design & Production',
        description:
            'Our team crafts every visual, interactive, and narrative detail with precision — bringing the concept to life across all required formats.',
        img: DEFAULT_IMAGES[2],
    },
    {
        num: '04',
        title: 'Testing & Refinement',
        description:
            'We review, test, and fine-tune every touchpoint to ensure seamless performance, visual consistency, and maximum impact.',
        img: DEFAULT_IMAGES[3],
    },
    {
        num: '05',
        title: 'Launch & Optimization',
        description:
            'We roll out the final deliverables, monitor real-world performance, and continuously optimize to drive lasting results.',
        img: DEFAULT_IMAGES[4],
    },
];

interface ProcessRowProps {
    title: string;
    description: string;
    isOpen: boolean;
    onToggle: () => void;
}

function ProcessRow({ title, description, isOpen, onToggle }: ProcessRowProps) {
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
                onClick={onToggle}
                className="utl-dd__button group relative z-10 flex w-full cursor-pointer items-center justify-between py-8 text-left transition-all duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                style={{
                    paddingLeft: activeOrHovered ? '30px' : '0px',
                    paddingRight: activeOrHovered ? '30px' : '0px',
                }}
                aria-expanded={isOpen}
            >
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
                            <path
                                d="M3 6l3 3 3-3"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <div
                        className="utl-dd__icon-bg pointer-events-none absolute inset-0 rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                        style={{
                            opacity: activeOrHovered ? 1 : 0,
                            transform: activeOrHovered
                                ? 'scale(1)'
                                : 'scale(0.7)',
                        }}
                    />
                </div>
            </button>

            {/* Expandable Description Content */}
            <div
                className="utl-dd__list relative z-10 overflow-hidden bg-[#1f1f1f] transition-[height] duration-300 ease-[cubic-bezier(.165,.84,.44,1)]"
                style={{ height: `${height}px` }}
            >
                <div
                    ref={bodyRef}
                    className="utl-dd__list__wrapper px-5 pb-8 sm:px-[30px]"
                >
                    <div className="utl__paragraph text-left text-[18px] font-light leading-relaxed text-white/80 sm:text-[20px]">
                        {description}
                    </div>
                </div>
            </div>
        </div>
    );
}

type Props = {
    eyebrow?: string;
    items?: ProcessStep[];
    defaultOpen?: number;
};

export default function OurProcess({
    eyebrow = 'Our Process',
    items = DEFAULT_ITEMS,
    defaultOpen = 0,
}: Props) {
    const [active, setActive] = useState<number | null>(defaultOpen);
    const [lastImg, setLastImg] = useState<number>(defaultOpen);

    const normalizedItems = items.map((it, i) => ({
        num: it.num ?? String(i + 1).padStart(2, '0'),
        title: it.title,
        description: it.description,
        img: it.img ?? DEFAULT_IMAGES[i % DEFAULT_IMAGES.length],
    }));

    const onClick = (i: number) => {
        if (active === i) {
            setActive(null);
            return;
        }
        setActive(i);
        setLastImg(i);
    };

    return (
        <section className="relative z-10 w-full">
            <style>{CSS}</style>

            <div className="grid w-full grid-cols-1 gap-10 lg:min-h-[85vh] lg:grid-cols-2 lg:gap-12">
                {/* Left Panel — aligned flush with the section container like What we offer */}
                <div className="flex flex-col">
                    <h3 className="utl__side-heading mb-5 text-[16px] font-normal leading-[1.1] text-white">
                        {eyebrow}
                    </h3>

                    <div
                        role="list"
                        className="my-auto flex w-full flex-col"
                    >
                        {normalizedItems.map((it, i) => (
                            <ProcessRow
                                key={it.num}
                                title={it.title}
                                description={it.description}
                                isOpen={active === i}
                                onToggle={() => onClick(i)}
                            />
                        ))}
                    </div>
                </div>

                {/* Right Panel — image-synced preview */}
                <aside className="op-panel-right min-h-[40vh] lg:min-h-[400px]">
                    {normalizedItems.map((it, i) => (
                        <img
                            key={it.num}
                            className={lastImg === i ? 'active' : ''}
                            src={it.img}
                            alt=""
                            draggable={false}
                        />
                    ))}
                </aside>
            </div>
        </section>
    );
}

const CSS = `
    .op-panel-right {
        position: relative;
        overflow: hidden;
        background: #0e1214;
    }
    .op-panel-right img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: blur(28px) saturate(1.15);
        transform: scale(1.18);
        opacity: 0;
        transition:
            opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
            transform 1.2s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.8s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .op-panel-right img.active {
        opacity: 1;
        transform: scale(1.1);
    }
    .op-panel-right::after {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(
            80% 60% at 60% 40%,
            rgba(255, 255, 255, 0.22) 0%,
            rgba(255, 255, 255, 0.04) 55%,
            rgba(0, 10, 20, 0.2) 100%
        );
        mix-blend-mode: overlay;
        pointer-events: none;
    }
`;
