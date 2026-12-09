import { Head } from '@inertiajs/react';
import { useEffect } from 'react';
import ServiceHero from '@/components/subservice/service-hero';
import ServiceIntro from '@/components/subservice/service-intro';
import ServiceOffers from '@/components/subservice/service-offers';
import ServiceStatement from '@/components/subservice/service-statement';
import OtherExpertise from '@/components/subservice/other-expertise';
import FaqAccordion from '@/components/subservice/faq-accordion';
import { services, type ServiceData } from '@/data/services';

interface SubserviceProps {
    slug: string;
}

export default function Subservice({ slug }: SubserviceProps) {
    useEffect(() => {
        // Ensure page starts at the top when navigating
        window.scrollTo(0, 0);
    }, [slug]);

    const serviceData: ServiceData | undefined = services[slug];

    if (!serviceData) {
        return (
            <div className="flex min-h-screen items-center justify-center text-white">
                Service not found.
            </div>
        );
    }

    return (
        <>
            <Head title={serviceData.title} />

            <div className="lay__page min-h-screen w-full bg-black text-white selection:bg-white selection:text-black">
                {/* Section 1: Hero */}
                <ServiceHero
                    title={serviceData.title}
                    label={serviceData.label}
                    ticker={serviceData.ticker}
                    bgImage={serviceData.bg}
                />

                {/* Sections 2 & 3: Overlapping Next Section (.ang-hero__next-section) */}
                <div className="lay__section ang-hero__next-section relative z-10 -mt-[60svh] pb-[100px] sm:pb-[130px] lg:pb-[150px]">
                    <div className="lay__container rows-150 mx-auto flex w-full max-w-[2000px] flex-col gap-[100px] px-5 sm:gap-[130px] sm:px-10 lg:gap-[150px] lg:px-[60px]">
                        {/* Divider Line */}
                        <div className="utl__line h-[1px] w-full bg-white/15" />

                        {/* Section 2: Why us (ServiceIntro) */}
                        <ServiceIntro
                            label="Why us"
                            text={serviceData.intro}
                        />

                        {/* Divider Line */}
                        <div className="utl__line h-[1px] w-full bg-white/15" />

                        {/* Section 3: What we offer (ServiceOffers) */}
                        <ServiceOffers
                            label="What we offer"
                            offers={serviceData.offers}
                        />

                        {/* Section 6: Service FAQ */}
                        <FaqAccordion
                            key={slug}
                            eyebrow={`${serviceData.label} · FAQ`}
                            items={serviceData.faqs}
                        />

                        {/* Divider Line */}
                        <div className="utl__line h-[1px] w-full bg-white/15" />

                        {/* Section 4: Service Statement & Stats */}
                        <ServiceStatement
                            text={serviceData.statement}
                            stats={serviceData.stats}
                        />

                        {/* Divider Line */}
                        <div className="utl__line h-[1px] w-full bg-white/15" />

                        {/* Section 5: Other Expertise */}
                        <OtherExpertise currentSlug={slug} />
                    </div>
                </div>


            </div>
        </>
    );
}
