import { Head, Link } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import BlogPostBody from '@/components/blog/BlogPostBody';
import BlogPostHeader from '@/components/blog/BlogPostHeader';
import BlogPostHero from '@/components/blog/BlogPostHero';
import RelatedPosts from '@/components/blog/RelatedPosts';
import blogPosts from '@/data/blog-posts';
import { useGrain } from '@/hooks/use-grain';

interface BlogPostPageProps {
    slug: string;
}

export default function BlogPostPage({ slug }: BlogPostPageProps) {
    const grainRef = useRef<HTMLCanvasElement>(null);
    useGrain(grainRef);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        return (
            <>
                <Head title="Article Not Found" />
                <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6 text-white">
                    <h1 className="text-3xl font-medium tracking-tight">
                        Article not found
                    </h1>
                    <Link
                        href="/blog"
                        className="rounded-full border border-white/20 px-6 py-3 text-sm text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-black"
                    >
                        Back to Blog
                    </Link>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title={post.title}>
                {post.description && (
                    <meta name="description" content={post.description} />
                )}
            </Head>

            <div className="lay__page relative min-h-screen w-full overflow-hidden bg-black text-white selection:bg-white selection:text-black">
                {/* Grain overlay */}
                <canvas
                    ref={grainRef}
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-0 h-full w-full"
                />

                {/* Hero Cover Image */}
                <BlogPostHero
                    img={post.heroImg || post.img}
                    srcset={post.heroSrcset || post.srcset}
                    alt={post.title}
                />

                {/* Article Content & Related Posts */}
                <div className="lay__section relative z-10 pt-12 pb-[100px] sm:pt-16 sm:pb-[130px] lg:pt-20 lg:pb-[150px]">
                    <div className="lay__container mx-auto flex w-full max-w-[2000px] flex-col gap-[80px] px-[6vw] sm:gap-[110px] sm:px-10 lg:gap-[150px] lg:px-[60px]">
                        <div className="flex flex-col gap-[60px] sm:gap-[80px]">
                            <BlogPostHeader
                                category={post.category}
                                title={post.title}
                                author={post.author}
                                authorAvatar={post.authorAvatar}
                                readTime={post.readTime}
                                date={post.date}
                            />

                            <BlogPostBody
                                blocks={post.content}
                                fallbackTitle={post.title}
                                fallbackDescription={post.description}
                            />
                        </div>

                        <div className="utl__line h-[1px] w-full bg-white/15" />

                        <RelatedPosts posts={blogPosts} currentSlug={post.slug} />
                    </div>
                </div>
            </div>
        </>
    );
}
