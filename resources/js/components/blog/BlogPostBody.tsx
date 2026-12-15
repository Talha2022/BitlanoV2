import type { BlogContentBlock } from '@/data/blog-posts';

interface BlogPostBodyProps {
    blocks?: BlogContentBlock[];
    fallbackTitle?: string;
    fallbackDescription?: string;
}

export default function BlogPostBody({
    blocks,
    fallbackTitle,
    fallbackDescription,
}: BlogPostBodyProps) {
    if (!blocks || blocks.length === 0) {
        return (
            <div className="blg-cms__article mx-auto w-full max-w-[820px]">
                <div className="space-y-6 text-[17px] font-light leading-[1.7] text-white/80 sm:text-[19px]">
                    {fallbackDescription ? (
                        <p>{fallbackDescription}</p>
                    ) : (
                        <p>
                            {fallbackTitle
                                ? `Full case study and insights for "${fallbackTitle}" are coming soon.`
                                : 'Article content is coming soon.'}
                        </p>
                    )}
                </div>
            </div>
        );
    }

    return (
        <article className="blg-cms__article mx-auto w-full max-w-[820px]">
            <div className="utl__rich-text blg-cms flex flex-col gap-7 sm:gap-8">
                {blocks.map((block, index) => {
                    switch (block.type) {
                        case 'heading':
                            return (
                                <h3
                                    key={index}
                                    className="mt-4 text-[22px] font-medium leading-[1.25] tracking-[-0.025em] text-white sm:text-[26px] lg:text-[30px]"
                                >
                                    {block.text}
                                </h3>
                            );

                        case 'paragraph':
                            return (
                                <p
                                    key={index}
                                    className="text-[16px] font-light leading-[1.75] text-white/80 sm:text-[18px]"
                                >
                                    {block.text}
                                </p>
                            );

                        case 'image':
                            return (
                                <figure
                                    key={index}
                                    className="my-2 overflow-hidden rounded-[4px] bg-white/5"
                                >
                                    <img
                                        src={block.src}
                                        alt={block.alt || ''}
                                        loading="lazy"
                                        className="h-auto w-full object-cover"
                                    />
                                </figure>
                            );

                        case 'video': {
                            const paddingBottom = block.aspectRatio
                                ? `${block.aspectRatio}%`
                                : '56.25%';
                            return (
                                <figure
                                    key={index}
                                    className="relative my-2 w-full overflow-hidden rounded-[4px] bg-white/5"
                                    style={{ paddingBottom }}
                                >
                                    <iframe
                                        src={block.src}
                                        title={block.title || 'Embedded video'}
                                        allowFullScreen
                                        className="absolute inset-0 h-full w-full border-0"
                                    />
                                </figure>
                            );
                        }
                    }
                })}
            </div>
        </article>
    );
}
