import { ClockIcon } from '@/components/blog/BlogCard';

interface BlogPostHeaderProps {
    category?: string;
    title: string;
    author?: string | null;
    authorAvatar?: string | null;
    readTime?: number | null;
    date?: string | null;
}

export default function BlogPostHeader({
    category,
    title,
    author,
    authorAvatar,
    readTime,
    date,
}: BlogPostHeaderProps) {
    const hasAuthor = Boolean(author);
    const hasReadTime = typeof readTime === 'number';
    const hasDate = Boolean(date);

    return (
        <header className="blg-cms__info-wrapper mx-auto flex w-full max-w-[1100px] flex-col items-center gap-6 sm:gap-8">
            <div className="flex w-full flex-col items-center gap-3 sm:gap-4">
                {category && (
                    <h2 className="blg-cms__preheading m-0 self-start text-left text-sm font-normal leading-[1.2] text-[#9d9d9d] sm:text-base">
                        {category}
                    </h2>
                )}
                <h1 className="blg-cms__heading m-0 max-w-[1100px] text-[32px] font-medium leading-[1.08] tracking-[-0.04em] text-white sm:text-[46px] lg:text-[62px]">
                    {title}
                </h1>
            </div>

            {(hasAuthor || hasReadTime || hasDate) && (
                <div className="blg-lst__info-wrapper blg-cms__hero flex flex-wrap items-center justify-start gap-2 self-start text-xs">
                    {hasAuthor && (
                        <div className="blg-lst__info__block flex items-center gap-2 rounded-full bg-[#ffffff1f] px-3.5 py-1.5 text-xs text-[#fffffff5]">
                            {authorAvatar && (
                                <img
                                    alt={author || ''}
                                    loading="lazy"
                                    src={authorAvatar}
                                    className="blg-lst__info__img h-[18px] w-[18px] rounded-full bg-white/10 object-cover"
                                />
                            )}
                            <span className="blg-lst__info__copy font-normal">
                                {author}
                            </span>
                        </div>
                    )}

                    {hasReadTime && (
                        <div className="blg-lst__info__block flex items-center gap-1.5 rounded-full bg-[#ffffff1f] px-3.5 py-1.5 text-xs text-[#fffffff5]">
                            <div className="blg-lst__info__icon relative bottom-[0.03em] flex h-[0.9em] w-[0.9em] shrink-0 items-center justify-center">
                                <ClockIcon />
                            </div>
                            <div className="blg-lst__info__copy flex items-center gap-0.5 font-normal">
                                <span>{readTime}</span>
                                <span>min</span>
                            </div>
                        </div>
                    )}

                    {hasDate && (
                        <div className="blg-lst__info__block flex items-center rounded-full bg-[#ffffff1f] px-3.5 py-1.5 text-xs text-[#fffffff5]">
                            <span className="blg-lst__info__date font-normal">
                                {date}
                            </span>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
