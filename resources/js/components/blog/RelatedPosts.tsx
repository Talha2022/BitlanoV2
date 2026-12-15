import { Link } from '@inertiajs/react';
import BlogCard from '@/components/blog/BlogCard';
import type { BlogPost } from '@/data/blog-posts';

interface RelatedPostsProps {
    posts: BlogPost[];
    currentSlug: string;
    heading?: string;
    viewAllLabel?: string;
}

export default function RelatedPosts({
    posts,
    currentSlug,
    heading = 'More Articles',
    viewAllLabel = 'View all',
}: RelatedPostsProps) {
    const related = posts
        .filter((post) => post.slug !== currentSlug)
        .slice(0, 3);

    if (related.length === 0) {
        return null;
    }

    return (
        <section className="flex flex-col gap-[30px]">
            {/* Header row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="m-0 text-[28px] font-normal leading-none tracking-[-0.04em] text-white sm:text-[36px] lg:text-[44px]">
                    {heading}
                </h2>

                <Link
                    href="/blog"
                    className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-2.5 text-sm font-normal text-white no-underline transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                    <span>{viewAllLabel}</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                        <polygon
                            fill="currentColor"
                            points="2.8,1.5 2.8,2.9 8.2,2.9 1.5,9.6 2.4,10.5 9.2,3.7 9.2,9.5 10.5,9.5 10.5,1.5"
                        />
                    </svg>
                </Link>
            </div>

            {/* 3-Column Grid */}
            <div className="blg-lst__collection-container">
                <div
                    role="list"
                    className="blg-lst__collection-wrapper grid grid-cols-1 gap-[10px] md:grid-cols-2 lg:grid-cols-3"
                >
                    {related.map((post) => (
                        <BlogCard key={post.slug} post={post} />
                    ))}
                </div>
            </div>
        </section>
    );
}
