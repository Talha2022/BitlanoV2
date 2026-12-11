export type ServiceOffer = {
    title: string;
    description?: string;
};

export type ServiceProcessStep = {
    title: string;
    description: string;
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
    process: ServiceProcessStep[];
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
        process: [
            {
                title: 'Briefing & Audience Insight',
                description: 'We analyze your brand positioning, target audience, and market dynamics to define clear campaign objectives and KPIs.',
            },
            {
                title: 'Creative Concepting',
                description: 'We develop a bold guiding idea, messaging framework, and visual direction designed to cut through the noise across channels.',
            },
            {
                title: 'In-House Production',
                description: 'Our team produces film, photography, motion design, and social-first assets with speed, craft, and consistent art direction.',
            },
            {
                title: 'Cross-Channel Rollout',
                description: 'We orchestrate placements across digital, paid social, OOH, and print so your message lands at the exact right moment.',
            },
            {
                title: 'Performance & Optimization',
                description: 'We track reach, engagement, and conversions in real time, continuously refining creatives and media spend for maximum ROI.',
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
        process: [
            {
                title: 'Channel Audit & Strategy',
                description: 'We evaluate your current presence, competitors, and cultural trends to build a platform-native content framework.',
            },
            {
                title: 'Content Planning & Scripting',
                description: 'We map out monthly editorial calendars, hooks, and storyboards tailored to Instagram, TikTok, LinkedIn, and YouTube Shorts.',
            },
            {
                title: 'Native Production & Editing',
                description: 'We shoot, edit, and animate fast-paced vertical videos and visual posts that feel native to every feed.',
            },
            {
                title: 'Community & Paid Amplification',
                description: 'We engage your community daily and amplify top-performing organic creatives through targeted paid social campaigns.',
            },
            {
                title: 'Analytics & Sprint Iteration',
                description: 'We deliver clear monthly performance breakdowns and use real audience data to sharpen each upcoming content sprint.',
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
        process: [
            {
                title: 'Brand Discovery & Positioning',
                description: 'We uncover your core purpose, values, and competitive edge to establish a clear strategic foundation and tone of voice.',
            },
            {
                title: 'Visual Direction & Exploration',
                description: 'We explore moodboards, typography, and color territories to define a distinctive visual language that fits your brand.',
            },
            {
                title: 'Identity & Logo Craft',
                description: 'We design iconic marks, custom typographic systems, and graphic elements built for legibility and lasting recognition.',
            },
            {
                title: 'Design System & Guidelines',
                description: 'We document rules, spacing, and modular components in a practical brand manual for seamless team-wide consistency.',
            },
            {
                title: 'Collateral & Rollout',
                description: 'We extend your new identity across packaging, editorial layouts, pitch decks, and digital touchpoints.',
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
        process: [
            {
                title: 'Culture Workshops & EVP',
                description: 'We interview your team and leadership to uncover what makes your workplace unique and craft an authentic Employer Value Proposition.',
            },
            {
                title: 'Employee Storytelling',
                description: 'We produce genuine photo and video portraits that showcase real people, real projects, and everyday team culture.',
            },
            {
                title: 'Career Experience Design',
                description: 'We design high-converting career pages and streamlined application flows that turn interest into qualified applications.',
            },
            {
                title: 'Targeted Recruitment Campaigns',
                description: 'We launch data-driven campaigns on LinkedIn, Instagram, TikTok, and job platforms to reach active and passive talent.',
            },
            {
                title: 'Onboarding & Retention Assets',
                description: 'We create branded welcome kits and internal guides that reinforce belonging from the first click to day one.',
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
        process: [
            {
                title: 'Concept & Wireframing',
                description: 'We define information architecture, prioritize content, and map user journeys into clear interactive wireframes.',
            },
            {
                title: 'UX/UI Web Design',
                description: 'We craft bespoke visual interfaces, typography, and motion concepts that guide visitors intuitively toward your goals.',
            },
            {
                title: 'Webflow Development',
                description: 'We build clean, responsive, and interactive sites with custom animations, CMS collections, and API or CRM integrations.',
            },
            {
                title: 'SEO & Performance QA',
                description: 'We optimize loading speed, semantic structure, metadata, and mobile responsiveness across all devices and browsers.',
            },
            {
                title: 'Launch & CMS Handover',
                description: 'We deploy your site smoothly, train your team on effortless content editing, and provide ongoing post-launch support.',
            },
        ],
    },
};
