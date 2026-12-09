export type ServiceOffer = {
    title: string;
    description?: string;
};

export type ServiceFAQ = {
    question: string;
    answer: string;
};

export type ServiceData = {
    title: string;
    label: string;
    ticker?: string;
    bg: string;
    intro: string;
    offers: (string | ServiceOffer)[];
    statement: string;
    stats: { value: string; label: string }[];
    faqs: ServiceFAQ[];
};

export const services: Record<string, ServiceData> = {
    campaigning: {
        title: 'Campaigning',
        label: 'Campaigning',
        ticker: 'Creative Strategy – Production – Media – Performance – ',
        bg: '/assets/hero/frame01.webp',
        intro: 'We create campaigns that cut through the noise — provocative, precise, and built to move people. From concept to execution, we combine strategic thinking with creative boldness to deliver campaigns that generate real impact for your brand.',
        offers: [
            {
                title: 'Creative Concept & Strategy',
                description:
                    'We develop communication strategies and creative guiding ideas that give your brand a unique voice. Bold, distinct, and designed to resonate across all channels.',
            },
            {
                title: 'Campaign Production',
                description:
                    'From high-end film production to dynamic social-first assets, we produce all campaign formats in-house with speed and craft.',
            },
            {
                title: 'Cross-Channel Media',
                description:
                    'Precision targeting meets creative impact. We orchestrate campaigns across digital, OOH, print, and experiential touchpoints.',
            },
            {
                title: 'Performance & Analytics',
                description:
                    'Continuous optimization driven by real-time data to maximize reach, engagement, and conversion rates.',
            },
        ],
        statement:
            'We turn bold ideas into campaigns that move people. Strategic at the core, fearless in execution — we create work that sticks, spreads, and delivers measurable results.',
        stats: [
            { value: '80+', label: 'Campaigns' },
            { value: '17', label: 'Awards' },
            { value: '7', label: 'Years of Experience' },
        ],
        faqs: [
            {
                question: 'What types of campaigns does Bitlano produce?',
                answer: 'We create integrated brand, product launch, awareness, and performance campaigns across digital, social media, out-of-home, print, and experiential channels — tailored to your audience and business goals.',
            },
            {
                question: 'How long does it take to plan and launch a campaign?',
                answer: 'Depending on scope and production requirements, a campaign typically takes 4 to 8 weeks from strategic kickoff and concepting to final asset delivery and media launch.',
            },
            {
                question: 'Do you handle both creative concepting and production in-house?',
                answer: 'Yes. From the guiding creative idea and copywriting to film, photography, motion design, and social-first assets, our in-house team manages the entire production pipeline.',
            },
            {
                question: 'Can you manage media buying and cross-channel distribution?',
                answer: 'We plan and orchestrate cross-channel media placements across paid social, display, search, and OOH, ensuring your creative reaches the right audience at the right moment.',
            },
            {
                question: 'How do you measure campaign success and ROI?',
                answer: 'We define clear KPIs before launch — from reach and brand lift to click-throughs and conversions — and provide transparent real-time reporting with continuous optimization.',
            },
        ],
    },
    'social-media': {
        title: 'Social Media',
        label: 'Social Media',
        ticker: 'Strategy – Content – Community – Paid Social – TikTok – ',
        bg: '/assets/hero/frame01.webp',
        intro: 'Social media is where culture happens. We craft content that fits natively into feeds, sparks conversation, and builds communities. From TikTok to Instagram, we speak the language of every platform — and the people on it.',
        offers: [
            {
                title: 'Content Strategy & Creation',
                description:
                    'We develop platform-specific content frameworks that capture culture and drive organic engagement.',
            },
            {
                title: 'Community Management',
                description:
                    'Active dialogue and community building that turns followers into passionate brand advocates.',
            },
            {
                title: 'Short-form & Reels Production',
                description:
                    'Fast-paced, native video content built specifically for TikTok, Instagram Reels, and YouTube Shorts.',
            },
            {
                title: 'Paid Social Ads',
                description:
                    'Data-driven paid social campaigns engineered for hyper-targeted reach, testing, and measurable ROI.',
            },
        ],
        statement:
            "We speak fluent social — across every platform, format, and algorithm. Our content doesn't interrupt the feed. It belongs there.",
        stats: [
            { value: '50+', label: 'Brands' },
            { value: '17', label: 'Awards' },
            { value: '7', label: 'Years of Experience' },
        ],
        faqs: [
            {
                question: 'Which social media platforms do you specialize in?',
                answer: 'We create platform-native strategies and content for Instagram, TikTok, LinkedIn, YouTube Shorts, and Facebook — always adapting formats and storytelling to how each algorithm and community behaves.',
            },
            {
                question: 'Do you handle content creation and filming?',
                answer: 'Yes. We handle everything from monthly content planning and scripting to shooting, editing, motion graphics, and copywriting for Reels, TikToks, and static posts.',
            },
            {
                question: 'Do you also take over community management?',
                answer: 'We can manage daily community engagement, respond to comments and messages in your brand voice, and actively nurture relationships with your followers.',
            },
            {
                question: 'How do you combine organic content with paid social ads?',
                answer: 'We use organic content to test what resonates culturally and then amplify top-performing creatives through targeted Meta, TikTok, and LinkedIn ad campaigns for maximum ROI.',
            },
            {
                question: 'How often will we receive performance reports?',
                answer: 'You receive monthly performance reports breaking down reach, engagement, follower growth, and ad conversions, along with actionable recommendations for the next sprint.',
            },
        ],
    },
    'branding-design': {
        title: 'Branding & Design',
        label: 'Branding & Design',
        ticker: 'Brand Strategy – Visual Identity – Design Systems – Guidelines – ',
        bg: '/assets/hero/frame01.webp',
        intro: 'A strong brand is more than a logo — it is a feeling, a promise, a world. We build visual identities that are coherent, timeless, and unmistakably yours. Every touchpoint considered, every detail intentional.',
        offers: [
            {
                title: 'Brand Strategy & Positioning',
                description:
                    'We define the foundation of your brand: purpose, values, positioning, and tone of voice that set you apart.',
            },
            {
                title: 'Visual Identity & Logo Design',
                description:
                    'Crafting iconic logos, typography, color palettes, and visual languages that stay memorable.',
            },
            {
                title: 'Design Systems & Guidelines',
                description:
                    'Scalable, modular design systems that guarantee visual consistency across every internal and external medium.',
            },
            {
                title: 'Brand Collateral',
                description:
                    'From editorial design to packaging and spatial branding — every tangible expression of your brand identity.',
            },
        ],
        statement:
            'A brand is the sum of every impression it leaves. We design identities that are coherent, timeless, and unmistakably yours — from the first glance to the last touchpoint.',
        stats: [
            { value: '80+', label: 'Brands Built' },
            { value: '17', label: 'Awards' },
            { value: '7', label: 'Years of Experience' },
        ],
        faqs: [
            {
                question: 'What is included in a full branding & design project?',
                answer: 'A complete branding project typically covers brand strategy and positioning, logo design, typography, color systems, visual language, brand guidelines, and key collateral touchpoints.',
            },
            {
                question: 'How long does a brand identity or rebrand take?',
                answer: 'Most brand identity projects take between 4 and 10 weeks, depending on whether we are refreshing an existing visual identity or building a comprehensive brand architecture from scratch.',
            },
            {
                question: 'Can you refresh our existing brand without losing recognition?',
                answer: 'Yes. We specialize in strategic brand evolutions — preserving the equity and trust you have already built while modernizing your visual system for digital and print.',
            },
            {
                question: 'Will we receive comprehensive brand guidelines?',
                answer: 'Every identity project concludes with a clear, practical brand manual or digital design system so your internal team and external partners can apply the brand consistently.',
            },
            {
                question: 'Do you design packaging, print, and digital assets too?',
                answer: 'Absolutely. Beyond the core identity, we design packaging, editorial layouts, pitch decks, social templates, and spatial branding so every touchpoint feels cohesive.',
            },
        ],
    },
    'employer-branding': {
        title: 'Employer Branding',
        label: 'Employer Branding',
        ticker: 'EVP – Recruitment – Storytelling – Culture – Onboarding – ',
        bg: '/assets/hero/frame01.webp',
        intro: 'The best talent chooses companies with a story worth joining. We help you tell yours — authentically and compellingly. From culture communication to recruitment campaigns, we position you as the employer people want to work for.',
        offers: [
            {
                title: 'EVP & Employer Positioning',
                description:
                    'We identify what makes your company culture truly unique and formulate a strong Employer Value Proposition.',
            },
            {
                title: 'Recruitment Campaigns',
                description:
                    'Targeted campaigns that reach active and passive talent on the platforms where they spend their time.',
            },
            {
                title: 'Employee Storytelling',
                description:
                    'Authentic stories told through video and photography that give candidates genuine insights into your team.',
            },
            {
                title: 'Culture & Onboarding Asset Design',
                description:
                    'Welcome packages, internal guides, and branded onboarding materials that foster belonging from day one.',
            },
        ],
        statement:
            'The best people choose companies with a story worth joining. We help you tell yours — with honesty, clarity, and creative power that attracts talent and keeps it.',
        stats: [
            { value: '40+', label: 'Companies' },
            { value: '17', label: 'Awards' },
            { value: '7', label: 'Years of Experience' },
        ],
        faqs: [
            {
                question: 'What is an Employer Value Proposition (EVP) and why do we need one?',
                answer: 'Your EVP defines what makes working at your company genuinely unique. It aligns your internal culture with external recruitment messaging so you attract candidates who truly fit.',
            },
            {
                question: 'How do you capture authentic employee stories?',
                answer: 'We conduct workshops and interviews with your team and produce authentic photo and video portraits that showcase real people, real projects, and genuine workplace culture.',
            },
            {
                question: 'Can you run targeted recruitment campaigns for hard-to-fill roles?',
                answer: 'Yes. We build data-driven recruitment campaigns on LinkedIn, Instagram, TikTok, and job platforms to reach both active applicants and passive top talent.',
            },
            {
                question: 'Do you also design career pages and onboarding materials?',
                answer: 'We design high-converting career pages, application flows, and branded onboarding kits that create a seamless, memorable candidate experience from first click to first day.',
            },
            {
                question: 'How quickly can we see results from employer branding?',
                answer: 'Paid recruitment campaigns can generate qualified applications within weeks, while a holistic employer brand builds sustainable long-term talent attraction and lower hiring costs.',
            },
        ],
    },
    websites: {
        title: 'Websites',
        label: 'Websites',
        ticker: 'Web Design – Development – Wireframe – SEO – UX/UI – ',
        bg: 'https://cdn.prod.website-files.com/651d15fb8f27f4a03c14ae8e/65ba76c6a529b3da20f8edf1_ese-expertise-hero-webseiten.jpg',
        intro: 'Our web experiences are based on coherent concepts – individually tailored to the use case. Our focus varies: functionality, storyline, gamification, or other web experiences. Key in all our over 80 projects: efficient user guidance, modern design, high-quality programming, and the cutting-edge web development tool Webflow.',
        offers: [
            {
                title: 'Conceptual Design/Wireframing',
                description:
                    "At the beginning, there's a goal-oriented concept. In the wireframing process, we sharpen the positioning – and the service offering. We provide new perspectives on services and determine how these can be presented in a user-friendly way. Thus, we create not just a beautiful – but an effective digital showcase for you. Subsequently, we build the information architecture, prioritize content, anticipate the user journey, and create the user experience around it. Thus, the core of the new brand communication already emerges in the wireframe.",
            },
            {
                title: 'Web Design',
                description:
                    "UX, UI? You're good with us. With our design expertise, we create goal-oriented designs that lead users exactly where you want them. Accompanied by an intuitive and creative experience.",
            },
            {
                title: 'Web Development',
                description:
                    'With Webflow, everything is possible. Your own browser game? Complex filters, hundreds of API connections, or animations? Our websites promise full functionality and interactivity.',
            },
            {
                title: 'SEO Strategies',
                description:
                    'Through our work with the web development tool Webflow, all our sites are SEO-ready. With optimized loading speed, no excess code, and intuitive handling, we lay the foundation for successful Google ranking. As SEO consultants, we assist you with further tricks, such as optimized texting.',
            },
        ],
        statement:
            'We can turn (almost) any idea into reality. We believe in the innovative and dynamic CMS Webflow. We merge innovation with performance – Webflow even ranks us among the «Top Rated» developers worldwide.',
        stats: [
            { value: '80', label: 'Projects' },
            { value: '17', label: 'Awards' },
            { value: '7', label: 'Years of Experience' },
        ],
        faqs: [
            {
                question: 'How long does it take to design and develop a custom website?',
                answer: 'Depending on complexity, custom animations, and integrations, a website project typically takes 4 to 12 weeks from wireframing and UX design to Webflow development and launch.',
            },
            {
                question: 'Why do you build websites primarily with Webflow?',
                answer: 'Webflow gives us full creative freedom for bespoke design, smooth animations, and clean semantic code — while empowering your team to edit content effortlessly without developer bottlenecks.',
            },
            {
                question: 'Will our new website be optimized for search engines (SEO)?',
                answer: 'Yes. Every site includes technical on-page SEO: fast load times, clean HTML structure, responsive mobile-first layouts, metadata, and schema readiness to help you rank and convert.',
            },
            {
                question: 'Can you integrate APIs, CRM tools, or custom interactive features?',
                answer: 'Absolutely. From custom filters and interactive product showcases to CRM, booking, and API integrations, we engineer websites tailored to your exact functional requirements.',
            },
            {
                question: 'Do you provide training and ongoing support after launch?',
                answer: 'We provide a tailored CMS handover for your team as well as ongoing maintenance, performance monitoring, and iterative feature support after your site goes live.',
            },
        ],
    },
};
