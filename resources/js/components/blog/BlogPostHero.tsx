interface BlogPostHeroProps {
    img: string;
    srcset?: string;
    alt: string;
}

export default function BlogPostHero({ img, srcset, alt }: BlogPostHeroProps) {
    return (
        <div className="blg-cms__hero-wrapper relative h-[50vh] w-full overflow-hidden bg-black sm:h-[62vh] lg:h-[75vh]">
            <img
                loading="eager"
                alt={alt}
                src={img}
                srcSet={srcset}
                sizes="100vw"
                className="blg-cms__hero-img h-full w-full object-cover object-center"
            />
            <div
                aria-hidden="true"
                className="blg-cms__hero-overlay pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black"
            />
        </div>
    );
}
