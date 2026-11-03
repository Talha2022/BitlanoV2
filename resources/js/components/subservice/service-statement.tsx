interface Stat {
    value: string;
    label: string;
}

interface ServiceStatementProps {
    label?: string;
    text: string;
    stats?: Stat[];
}

/**
 * ServiceStatement — Section 4: Editorial statement and stats grid
 *
 * Exact replica of the ESE Agency layout:
 * - .utl-lead__block with inline-block heading ("This is Bitlano") and inline lead paragraph
 * - .utl__line divider
 * - .utl__grid.numbers with 3-column stats (.fct__number at 100px and .fct__paragraph at 16px)
 */
export default function ServiceStatement({
    label = 'This is Bitlano',
    text,
    stats = [
        { value: '80', label: 'Projects' },
        { value: '17', label: 'Awards' },
        { value: '7', label: 'Years of Experience' },
    ],
}: ServiceStatementProps) {
    return (
        <>
            {/* Editorial Lead Statement */}
            <div
                cb-scrolltrigger-element="20"
                className="utl-lead__block relative z-10 w-full"
            >
                <h3 className="utl-lead__heading mr-[4em] mb-4 inline-block align-top text-[16px] font-normal leading-none text-white sm:mr-[8em] sm:mb-0">
                    {label}
                </h3>
                <p className="utl-lead__paragraph inline text-[clamp(24px,4vw,75px)] font-light leading-[1.25] tracking-[-0.015em] text-white">
                    {text}
                </p>
            </div>

            {/* Divider Line between statement and stats */}
            <div className="utl__line h-[1px] w-full bg-white/15" />

            {/* Stats Numbers Grid */}
            {stats && stats.length > 0 && (
                <div className="utl__grid numbers relative z-10 grid w-full grid-cols-1 gap-y-[60px] md:grid-cols-3 md:gap-x-10 md:gap-y-0">
                    {stats.map(({ value, label: statLabel }, idx) => (
                        <div key={idx} className="utl__grid-block flex flex-col">
                            <h4 className="fct__number mb-[10px] text-[70px] font-normal leading-none tracking-[-0.05em] text-white lg:text-[100px]">
                                {value}
                            </h4>
                            <p className="fct__paragraph text-[16px] font-light leading-none text-white/80">
                                {statLabel}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}
