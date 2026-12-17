import { usePage } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, type PropsWithChildren } from 'react';
import StaticBackground from '@/components/contact/static-background';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { subscribeLenis, useLenis } from '@/hooks/use-lenis';

gsap.registerPlugin(ScrollTrigger);

export default function GuestLayout({ children }: PropsWithChildren) {
    useLenis();

    const { url } = usePage();
    const mainRef = useRef<HTMLElement>(null);
    const footerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mainEl = mainRef.current;
        const footerEl = footerRef.current;
        if (!mainEl || !footerEl) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                mainEl,
                {
                    scale: 1,
                    borderBottomLeftRadius: '0px',
                    borderBottomRightRadius: '0px',
                },
                {
                    scale: 0.9,
                    borderBottomLeftRadius: '32px',
                    borderBottomRightRadius: '32px',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: footerEl,
                        start: 'top bottom',
                        end: 'bottom bottom',
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                },
            );
        });

        const unsubscribeLenis = subscribeLenis(() => {
            ScrollTrigger.update();
        });

        // Refresh after route transition settles
        const refreshTimer = window.setTimeout(() => {
            ScrollTrigger.refresh();
        }, 120);

        return () => {
            window.clearTimeout(refreshTimer);
            unsubscribeLenis();
            ctx.revert();
        };
    }, [url]);

    return (
        <div className="relative bg-[#1f1f1f]">
            {/* TV static background matching footer */}
            <div className="pointer-events-none fixed inset-0 z-0">
                <StaticBackground />
            </div>
            <div className="fixed top-0 right-0 left-0 z-50">
                <Navbar transparent />
            </div>
            <main
                ref={mainRef}
                className="relative z-10 origin-bottom overflow-hidden bg-black will-change-transform"
            >
                {children}
            </main>
            <div ref={footerRef} className="relative z-10">
                <Footer />
            </div>
        </div>
    );
}
