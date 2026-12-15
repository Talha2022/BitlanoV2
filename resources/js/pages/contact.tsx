import { useEffect, useState, type FormEvent } from 'react';
import { Head } from '@inertiajs/react';
import StaticBackground from '@/components/contact/static-background';

const keyvisual = '/assets/contact/main.jpg';

export default function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !message.trim()) {
            return;
        }
        setSubmitted(true);
    };

    const handleReset = () => {
        setName('');
        setEmail('');
        setMessage('');
        setSubmitted(false);
    };

    return (
        <>
            <Head title="Contact" />

            {/* Main Split Layout */}
            <div className="flex min-h-screen w-full flex-1 flex-col lg:flex-row">
                {/* LEFT COLUMN: Contact Form */}
                <div
                    className="relative z-10 order-last flex w-full flex-col justify-between px-6 pt-24 pb-10 sm:px-10 sm:pt-28 sm:pb-14 lg:order-first lg:w-[48%] lg:px-14 xl:w-[45%] 2xl:w-[42%]"
                    style={{ backgroundColor: '#1a1a1a' }}
                >
                    {/* TV static overlay scoped to left column */}
                    <StaticBackground />

                    <div className="relative z-10 flex flex-1 flex-col justify-between">
                        <div>
                            {/* Main Title */}
                            <h1 className="mb-3 text-[56px] leading-none font-bold tracking-tight text-white sm:text-[68px] lg:text-[76px]">
                                Contact
                            </h1>
                            <p className="mb-8 text-sm font-light leading-relaxed text-white/60 sm:text-base">
                                Tell us about your project, timeline, and goals — we&apos;ll get back to you shortly.
                            </p>

                            {submitted ? (
                                <div className="rounded-2xl border border-white/15 bg-[#262626] p-6 sm:p-8">
                                    <p className="mb-2 text-lg font-medium text-white">
                                        Thank you, {name}.
                                    </p>
                                    <p className="mb-6 text-sm font-light leading-relaxed text-white/70">
                                        Your message has been received. We&apos;ll reach out to{' '}
                                        <span className="text-white">{email}</span> as soon as possible.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={handleReset}
                                        className="cursor-pointer rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name */}
                                    <div>
                                        <label
                                            htmlFor="contact-name"
                                            className="mb-1.5 block text-xs font-medium tracking-wide text-white/70 uppercase"
                                        >
                                            Name *
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Your name"
                                            className="w-full rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder-white/35 transition-colors outline-none focus:border-white"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label
                                            htmlFor="contact-email"
                                            className="mb-1.5 block text-xs font-medium tracking-wide text-white/70 uppercase"
                                        >
                                            Email *
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@company.com"
                                            className="w-full rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder-white/35 transition-colors outline-none focus:border-white"
                                        />
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="mb-1.5 block text-xs font-medium tracking-wide text-white/70 uppercase"
                                        >
                                            Message *
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            rows={4}
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="Tell us about your project..."
                                            className="w-full resize-none rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder-white/35 transition-colors outline-none focus:border-white"
                                        />
                                    </div>

                                    {/* Submit */}
                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition-all duration-300 hover:bg-white/90 sm:w-auto"
                                        >
                                            <span>Send Message</span>
                                            <svg
                                                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                viewBox="0 0 12 12"
                                                fill="currentColor"
                                            >
                                                <polygon points="2.8,1.5 2.8,2.9 8.2,2.9 1.5,9.6 2.4,10.5 9.2,3.7 9.2,9.5 10.5,9.5 10.5,1.5" />
                                            </svg>
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>

                        {/* Subtle direct email footer */}
                        <div className="mt-10 border-t border-white/10 pt-5 text-xs text-white/50">
                            Prefer email?{' '}
                            <a
                                href="mailto:info@bitlano.com"
                                className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                            >
                                info@bitlano.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: Keyvisual — shown on mobile first, full height on desktop */}
                <div className="relative order-first flex min-h-[60vh] w-full flex-col items-center justify-end overflow-hidden sm:min-h-[400px] lg:order-last lg:min-h-screen lg:w-[52%] xl:w-[55%] 2xl:w-[58%]">
                    {/* Keyvisual background image */}
                    <img
                        src={keyvisual}
                        alt="Bitlano contact"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                </div>
            </div>
        </>
    );
}
