import HeroImg from "../assets/images/Hero.webp";
import HeroImgSm from "../assets/images/HeroSm.webp";
import ProjectImg1 from "../assets/images/website1.webp";
import ProjectImg2 from "../assets/images/website2.webp";
import ProjectImg3 from "../assets/images/website3.webp";
import ProjectImg4 from "../assets/images/website4.webp";
import ProjectImg5 from "../assets/images/website5.webp";
import Service2 from "../assets/images/review-funnel.webp";
import Service3 from "../assets/images/text-back.webp";
import Service4 from "../assets/images/marketing.webp";
import Service5 from "../assets/images/gbp.webp";
import Service6 from "../assets/images/text-back.webp";
import OpenAiLogo from "../assets/images/technology-used/openai.png";
import GoogleLogo from "../assets/images/technology-used/google.png";
import AwsLogo from "../assets/images/technology-used/aws.png";
import CloudflareLogo from "../assets/images/technology-used/cloudflare.png";
import FacebookLogo from "../assets/images/technology-used/facebook.png";
import AppDownloadQr from "../assets/images/app/download-qr.png";
import ProcessPhoto from "../assets/images/home/process-contractor.png";

/**
 * Public site settings
 *
 * Update verified public details here. Leave optional links blank until a real,
 * public destination is available; blank social links are not rendered.
 */
export const publicSite = {
    name: "Uplift Contractor",
    owner: "Jafar Khan",
    websiteUrl: "https://upliftcontractor.com",
    location: "Savar, Dhaka, Bangladesh",
    contact: {
        email: "info@upliftcontractor.com",
        phone: "+8801834969563",
    },
    booking: {
        // Add the real public booking URL here after it has been confirmed.
        url: "https://app.upliftcontractor.com/book/discovery-call",
        fallbackUrl:
            "mailto:info@upliftcontractor.com?subject=Uplift%20Contractor%20call%20request",
    },
    social: {
        facebook: "",
        instagram: "",
        linkedin: "",
    },
};

/**
 * data.js
 * --------------------------------------------------------------------------
 * Central content store for the homepage.
 * Keep all editable text here so .astro files stay presentation-only.
 *
 * HOW TO USE IN index.astro (frontmatter at the very top):
 *   ---
 *   import { about, services } from "../data/data.js";
 *   ---
 *
 * Then render, e.g. the about description:
 *   <p class="about__description">{about.description}</p>
 *
 * And loop the service cards:
 *   {
 *     services.map((service) => (
 *       <article class="services-item">
 *         <h3 class="services-item__title">{service.title}</h3>
 *         <p>{service.description}</p>
 *       </article>
 *     ))
 *   }
 * --------------------------------------------------------------------------
 */

/* ============================ About section ============================ */
export const hero = {
    // The plan terms under the buttons, each after its icon (Jafar, 2026-11-29; was the
    // badge on top). `icon` is a symbol in public/abovethefold.svg.
    terms: [
        { icon: "lu-wallet", text: "$100 a month" },
        { icon: "lu-file-x", text: "No contract" },
        { icon: "lu-wrench", text: "Done for you" },
    ],
    title: {
        start: "Website design &",
        middle: "marketing systems for",
        highlights: ["contractors &", "home service pros"],
    },
    description:
        "No need to rely on word of mouth or door-to-door. We will provide a <strong>simple yet extremely effective foundational marketing system</strong> to help you <strong>win more work</strong>. But you need to commit to using it!",
    cta: `Book a call`,
    secondaryCta: { label: "See what's included", href: "#pricing" },
};

export const rating = {
    sources: [
        { id: "fiverr", name: "Fiverr", url: "https://www.fiverr.com/coder_jafar" },
        { id: "upwork", name: "Upwork", url: "https://www.upwork.com/freelancers/~01a42f93cda30a0887" },
        { id: "dribbble", name: "Dribbble", url: "https://dribbble.com/mdjafar123/reviews" },
    ],
    sourcesLabel: "Fiverr, Upwork and Dribbble",
    score: "5.0",
    outOf: "out of 5,",
    count: "86 reviews",
    href: "#reviews",
    newTab: "(opens in a new tab)",
};

export const reviews = {
    title: "Reviews",
    lead: "Every Uplift website is built by Jafar, who has been building websites for businesses worldwide since 2021. Here are some real reviews from those clients, copied word for word.",
    facts: [
        { value: "200+", label: "projects in total" },
        { value: "120+", label: "projects on", source: true },
    ],
    more: "Read all 82 reviews",
    listLabel: "Client reviews from Fiverr, Upwork and Dribbble",
    starsLabel: "5 out of 5 stars",
    swipeHint: "Swipe for more",
    items: [
        {
            source: "fiverr",
            name: "alicelyapkova",
            country: "United States",
            quote: "coder_jafar has already completed 3 projects for me and every time he delivered before the expected date. He's easy to communicate with, quick to respond and very detail oriented.",
        },
        {
            source: "upwork",
            name: "Bookkeeping business",
            country: "United States",
            quote: "It not only meets but exceeds my expectations. You went above and beyond to bring this project to life within an incredibly short timeframe, and your attention to detail, creativity, and dedication truly shone through.",
            starsLabel: "4.9 out of 5 stars",
        },
        {
            source: "fiverr",
            name: "benita_bell",
            country: "United States",
            quote: "Md Jafar did an amazing job helping with my companies website. He was very efficient and friendly, and listened to every little detail I kept wanting to change.",
        },
        {
            source: "dribbble",
            name: "AY-Legal",
            country: "United Kingdom",
            quote: "Very fast and professional delivery, communication was good and fast. Jafar understood completely what i needed from min 1! Overall a very good expirience, i recommend.",
        },
        {
            source: "fiverr",
            name: "vikrantdwivedi",
            country: "Canada",
            quote: "He is very quick in his response and as well as with suggestion in case you need it… he delivered the site before the timeline.",
        },
        {
            source: "upwork",
            name: "Adam",
            country: "Canada",
            quote: "Jafar was great to work with, he delivered our project above and beyond expectations and within our tight time frame. I would 100% recommend working with him.",
        },
        {
            source: "fiverr",
            name: "ezechiel89",
            country: "United States",
            quote: "2nd project and still amazed by the detail of his work… always open even after delivery to help with the system maintenance or other stuff",
        },
        {
            source: "fiverr",
            name: "doofie",
            country: "United Arab Emirates",
            quote: "Jafar is awesome! He did everything I requested and I am very happy with the final result. I have finally found my go-to web developer… If you're looking for a hassle-free web design, your search is over!",
        },
        {
            source: "fiverr",
            name: "sookyoahn",
            country: "United States",
            quote: "Great guy to work with. My website came out perfect and the job was completed ahead of schedule.",
        },
        {
            source: "fiverr",
            name: "shawnalumm",
            country: "Spain",
            quote: "Great work again! This is my sixth time working with Jafar!",
        },
    ],
};

export const brandLogo = {
    title: "Powered by trusted technology",
    logos: [
        { name: "OpenAI", image: OpenAiLogo },
        { name: "Google", image: GoogleLogo },
        { name: "AWS", image: AwsLogo },
        { name: "Cloudflare", image: CloudflareLogo },
        { name: "Facebook", image: FacebookLogo },
    ],
};

/* ============================ The problem section ============================ */
// The four problems from the current about copy, word for word. `icon` is a
// Phosphor fill symbol in public/sprite.svg.
export const problem = {
    badge: "The problem",
    title: "Even among good contractors, we keep seeing the same issues come up again and again. It's not because of a lack of effort. They're working hard.",
    highlight: "It's because the fundamental system isn't in place.",
    items: [
        {
            icon: "ph-eye-slash",
            title: "Hard to find on Google",
            description:
                "One of the most important pieces is the Google Business Profile (GBP). When homeowners search for local trades near them, these contractors' profiles don't show up in the results, while their competitors with strong profile & good reviews do. They've set up GBP, but not the right way, and they're not managing it actively. Their reviews are growing slowly, like they're stuck.",
        },
        {
            icon: "ph-monitor",
            title: "A website that sits there like a statue",
            description:
                "They're spending hard-earned money on ads, yet their conversion rate is poor because the leads who click through land on a website that sits there like a statue. Not a high-converting, functional website that captures leads and instantly turns them into text conversations that go directly to the contractor's phone.",
        },
        {
            icon: "ph-coins",
            title: "Money left on the table",
            description:
                "They're not running marketing campaigns to their past customers like promotions, discounts, referral offers etc. So they're leaving money on the table instead of getting the most out of every customer.",
        },
        {
            icon: "ph-phone-x",
            title: "Leads slip through the cracks",
            description:
                "Even with the leads they are already getting, they may forget to follow up, reply too slowly, or miss calls. Their leads, customers, jobs, quotes, invoices, and other important information are scattered across different tools and places. It's simply not an easy way to manage a business the way it should be managed.",
        },
    ],
};

/**
 * Hard truth (v3, Jafar 2026-11-27): his letter, word for word
 * (docs/redesign/hard-truth-original.md). Never shorten or rephrase it; only the steps may
 * fold behind `open`. It replaces the problem section. The letter fills word by word as you
 * scroll, up to "right order." (motion.js); an array paragraph is one paragraph on desktop
 * and separate lines on phones. `name` labels a step in the desktop step rail.
 */
// Jafar's byline (components/Byline.astro): under the Hard truth heading and in About.
// `photo`: import his photo from src/assets/images and set it here; until then the
// byline shows his initials.
export const founder = {
    name: "Jafar Khan",
    role: "Founder",
    initials: "JK",
    photo: null,
};

export const hardTruth = {
    badge: "Straight talk for contractors",
    title: "Know the hard truth.",
    titleSoft: "Understand what your business needs next.",
    letter: [
        [
            "Being good at what you do isn’t enough to keep your business growing.",
            "Here’s the hard truth, and exactly what your next step should be.",
        ],
        "You’re a great contractor. You’re honest, and your work speaks for itself. Right now most of your jobs probably come from word of mouth, referrals, maybe knocking on doors. That works, but it’s only one way in.",
        "When a homeowner needs a local contractor, the first thing they do is search online. And if they can't find you online, you're missing opportunities to get in front of potential customers in your local area. That's why you need a strong online presence by having a proper marketing system in place.",
    ],
    marks: [
        "Being found is half the battle.",
        "Being trusted is the other half.",
    ],
    after: "The good news is that marketing isn’t rocket science. It works best when you build it in the right order.",
    open: "Read the 3 steps, in order",
    steps: [
        {
            name: "Foundation",
            title: "Step 1: Foundation",
            parts: [
                {
                    lead: "Set up your Google Business Profile properly.",
                    text: [
                        "This is one of the most important places for local contractors to establish their online presence. Set up your profile correctly, optimize it for local searches, keep your business information updated, upload photos of your latest projects, and respond to customer reviews.",
                        "And don't forget to consistently ask your satisfied customers to share their honest experiences through Google reviews. Your reputation matters.",
                    ],
                },
                {
                    lead: "A website that works.",
                    text: [
                        "It should be professional, fast and built to rank. It should also turn visitors into leads, with missed calls and form fills becoming text conversations on your phone so no lead slips away. Connect it to your Google Business Profile.",
                    ],
                },
                {
                    lead: "Social media.",
                    text: [
                        "Set up a Facebook page and post regularly. Short reels of your work do great.",
                    ],
                },
            ],
            then: "With this in place, you’re active, Google knows who you are, and homeowners can find you and trust you. Now stay consistent. It takes some time, and that’s normal.",
            payoff: "We set all of this up for you",
        },
        {
            name: "SEO",
            title: "Step 2: SEO",
            text: "Want Google and AI search to show you more often than your competitors? That’s what SEO does. It makes your presence louder.",
            payoff: "We do this on the Pro plan",
        },
        {
            name: "Paid ads",
            title: "Step 3: Paid ads",
            text: "Want leads faster? Ads put you at the top right away. But they work best on top of a solid foundation, not instead of one.",
        },
    ],
    closing: [
        "Step by step. Don’t skip ahead.",
        "So what does UpliftContractor actually do, and do you even need us? Keep reading. The next section tells you straight.",
    ],
};

export const reason = {
    badge: "Why choose us",
    icon: "arrow-right",
    // The <br /> puts the second half on its own line (approved design, 2026-11-17).
    title: `Why we're <span class="marked-text">"totally unique"</span><br />...just like everyone else, right?`,
    // `icon` names a symbol in public/sprite.svg (Phosphor fill).
    content: [
        {
            icon: "ph-thumbs-up",
            title: "Simple to use",
            description:
                "We built Uplift Contractor with the core concept of being simple to use, so everything is made to be exactly that.",
        },
        {
            icon: "ph-wallet",
            title: "Affordable",
            description:
                "Our prices are designed to keep you for 10 years, not 10 weeks. We're in it for the long haul.",
        },
        {
            icon: "ph-file-x",
            title: "No contracts",
            description:
                "If it's affordable & awesome, why would we need a contract... if you're happy, you'll stay. You are not locked-in here.",
        },
        {
            icon: "ph-shield-check",
            title: "No bullsh*t",
            description:
                "We don't believe in the fluff, we just tell you exactly what we're going to do and we do it. Period.",
        },
    ],
};

/* ============================ About section ============================ */
export const about = {
    // Small badge above the heading (uses the <Badge> component)
    badge: "About us",

    // v3.1 (Jafar, 2026-11-28): About merges "Why choose us". Plain heading, the
    // statement with a text byline (no photo of Jafar anywhere, plan core), then the
    // promise and the four reasons that prove it.
    title: "Why Uplift Contractor exists",
    statement:
        "Most contractors know they need a proper marketing system, but don't have the time to learn it. So we build it for you, in the right order, and keep it running.",
    promise:
        "We help contractors grow and expand in the easiest and most affordable way possible.",
    // `icon` names a symbol in public/sprite.svg (Phosphor fill).
    reasons: [
        {
            icon: "ph-thumbs-up",
            title: "Simple to use",
            description:
                "It runs quietly in the background. No extra effort, no extra staff needed. We handle the tech and help whenever you need us.",
        },
        {
            icon: "ph-wallet",
            title: "Affordable",
            description:
                "Our prices are designed to keep you for 10 years, not 10 weeks. We're in it for the long haul.",
        },
        {
            icon: "ph-file-x",
            title: "No contracts",
            description:
                "If it's affordable & awesome, why would we need a contract... if you're happy, you'll stay. You are not locked-in here.",
        },
        {
            icon: "ph-shield-check",
            title: "No bullsh*t",
            description:
                "We don't believe in the fluff, we just tell you exactly what we're going to do and we do it. Period.",
        },
    ],

    // Main paragraph. Keep as a single template string.
    description: `<div>Even among good contractors, we keep seeing the same issues come up again and again. It's not because of a lack of effort. They're working hard. It's because the fundamental system isn't in place.</div>

<div> <div class="icon icon--problem"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg></div> One of the most important pieces is the Google Business Profile (GBP). When homeowners search for local trades near them, these contractors' profiles don't show up in the results, while their competitors with strong profile & good reviews do. They've set up GBP, but not the right way, and they're not managing it actively. Their reviews are growing slowly, like they're stuck.</div>

<div><div class="icon icon--problem"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg></div>They're spending hard-earned money on ads, yet their conversion rate is poor because the leads who click through land on a website that sits there like a statue. Not a high-converting, functional website that captures leads and instantly turns them into text conversations that go directly to the contractor's phone.</div>

<div><div class="icon icon--problem"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg></div>They're not running marketing campaigns to their past customers like promotions, discounts, referral offers etc. So they're leaving money on the table instead of getting the most out of every customer.</div>

<div><div class="icon icon--problem"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg></div>Even with the leads they are already getting, they may forget to follow up, reply too slowly, or miss calls. Their leads, customers, jobs, quotes, invoices, and other important information are scattered across different tools and places. It's simply not an easy way to manage a business the way it should be managed. </div>

<div><div class="icon icon--solution"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L20.2169 2.82598C20.6745 2.92766 21 3.33347 21 3.80217V13.7889C21 15.795 19.9974 17.6684 18.3282 18.7812L12 23L5.6718 18.7812C4.00261 17.6684 3 15.795 3 13.7889V3.80217C3 3.33347 3.32553 2.92766 3.78307 2.82598L12 1ZM16.4524 8.22183L11.5019 13.1709L8.67421 10.3431L7.25999 11.7574L11.5026 16L17.8666 9.63604L16.4524 8.22183Z"></path></svg></div>Uplift Contractor was built to fix exactly this, for contractors who don't want to learn tech, just want to focus on the business. We help contractors grow and expand in the most easiest & affordable way possible by setting up the foundational marketing system. A high-converting, functional website, GBP setup and ongoing management, an easy-to-use business management app with AI-powered features, including a 5-Star Review Funnel, Missed Call Text Back, automated follow-ups, one-click marketing campaigns, and one simple place to track and organize leads, customers, quotes, jobs, scheduling, payments, and more.</div>

The whole thing runs quietly in the background. No extra effort, no extra staff needed. And behind it all, we handle the tech, keep everything running, and help whenever you need us.`,
    // "Read more" link
    readMore: "Read more",
};

/* ============================ Services section ============================ */
// The six services: tabs on desktop, an accordion on phones.
// `items` keep the current wording; the homepage shows the <strong> part as
// each point's title and the rest as its text.
// `sample` is made-up demo data for the phone screen, always shown with the
// "Sample" label. Message types: "alert" (red chip), "note" (green chip),
// "out" (the contractor's text), "in" (the customer's text). Chip icons are
// symbols in public/abovethefold.svg.
export const services = {
    badge: "Our services",
    icon: "icon",
    title: "Simple systems that actually work.",
    highlight: "No degrees required.",
    tabsLabel: "Our services",
    // The first service opens first (Jafar, 2026-11-29).
    activeIndex: 0,
    // The sample phone beside each service (desktop). Off for now (Jafar, 2026-11-29);
    // set to true to show them again. Each service keeps its `sample`.
    showSamples: false,
    sampleLabel: "Sample",
    phoneLabel: "Sample phone screen",
    phoneTime: "9:41",
    content: [
        {
            thumbnail: ProjectImg3,
            title: "Premium functional website",
            description:
                "Get a high converting premium designed website that builds trust & credibility instantly & turns leads into text conversations that go DIRECTLY to your phone.",
            items: [
                "<strong>Get found on Google.</strong> If customers are searching for your services and can't find you, that's a problem. Don't worry, we'll help make sure you're easier to find.",
                "<strong>Showcase Your Best Reviews</strong> We all have one or two bad reviews... That doesn't mean your customers need to see them.",
                "<strong>Never lose a website lead.</strong> Every website inquiry goes directly into your CRM, so you can track it, reply quickly, and follow up",
                "<strong>Mobile Friendly & Super  Fast.</strong> 87% of people visit websites on their phones. We make sure your business looks extra sleek on mobile, and load speed? Always A+ fast",
            ],
            sample: {
                contact: {
                    initials: "MK",
                    name: "Mark K.",
                    meta: "Website enquiry · gutters",
                },
                messages: [
                    {
                        type: "note",
                        icon: "lu-globe",
                        text: "New website enquiry · 8:15 AM",
                    },
                    {
                        type: "in",
                        text: "Hi, my gutters are overflowing. Can someone check them next week?",
                    },
                    {
                        type: "out",
                        text: "Hi Mark, thanks for reaching out to Pine Ridge Roofing! Does Tuesday at 10 work?",
                    },
                    {
                        type: "in",
                        text: "Tuesday works. Thanks for the quick reply!",
                    },
                    {
                        type: "note",
                        icon: "lu-user-plus",
                        text: "Saved as a new lead",
                    },
                ],
            },
        },
        {
            thumbnail: Service2,
            title: "5-Star Magic Review Funnel",
            description: `Start Getting the Reviews You Deserve. Start Ranking Higher On Google. Start Getting Chosen Over Your Competition.`,
            items: [
                "<strong>5-Star Reviews Only</strong> You can't make everyone happy, but our magic funnel sure can. Five stars, every time.",
                `<strong>Automatic Follow-Up Reminders</strong>. "Sure I'll leave you a review", but the truth is people forget. We’ll 'gently' reminder them for a few weeks until they remember.`,
                "<strong>Ask For Reviews In One Click</strong> As promised, we keep it simple. If you're confused, we're fired and extremely embarrassed.",
                "<strong>Stop worrying about bad reviews.</strong> Unsure if you should ask for a review? We’ll take the guesswork out by guiding your customer to leave a 5-star review!",
            ],
            sample: {
                contact: {
                    initials: "MT",
                    name: "Mike T.",
                    meta: "Job done · roof repair",
                },
                messages: [
                    {
                        type: "note",
                        icon: "lu-circle-check",
                        text: "Job marked done · 4:30 PM",
                    },
                    {
                        type: "out",
                        text: "Thanks for choosing Pine Ridge Roofing, Mike! How did we do? Leave us a quick review here.",
                    },
                    {
                        type: "in",
                        text: "Great crew, done in one day. Just left you 5 stars!",
                    },
                    {
                        type: "note",
                        icon: "lu-star",
                        text: "New 5-star review",
                    },
                ],
            },
        },
        {
            thumbnail: Service3,
            title: "Missed call text back",
            description: `Everyone misses calls, but not everyone texts back. Be the one who does. Outshine your competition.`,
            items: [
                "<strong>Stand out from your competition</strong> Everyone misses calls, but not everyone texts back. Be the one who does and outshine your competition.",
                "<strong>No More Lost Leads</strong>. On a job site and can't answer the phone? No problem, we'll fire off a text and start the conversation for you.",
                "<strong>Show Customers You Care.</strong> Your ex didn't like it when you missed their calls - neither do your customers. At least send a text so they know you care.",
                "<strong>Be available 24/7.</strong> Missed a call after hours? No worries, we’ll make sure everyone feels loved even while you’re getting your beauty sleep.",
            ],
            sample: {
                contact: {
                    initials: "DR",
                    name: "Dana R.",
                    meta: "New lead · roofing",
                },
                messages: [
                    {
                        type: "alert",
                        icon: "lu-phone-missed",
                        text: "Missed call · 10:42 AM",
                    },
                    {
                        type: "out",
                        text: "Hi, this is Pine Ridge Roofing. Sorry we missed your call! What can we help with?",
                    },
                    {
                        type: "in",
                        text: "Leak over the garage after the storm. Can someone look this week?",
                    },
                    {
                        type: "out",
                        text: "Yes! Does Thursday at 9 work? I'll send the address form.",
                    },
                    {
                        type: "note",
                        icon: "lu-user-plus",
                        text: "Saved as a new lead",
                    },
                ],
            },
        },

        {
            thumbnail: Service4,
            title: "One-Click Marketing Campaigns",
            description: `You know it, and we know it… Referrals and repeat customers are the best. Let’s get you both!`,
            items: [
                "<strong>Done for you.</strong> Again... let’s keep it simple. Activate our pre-built marketing campaigns with just one click.",
                "<strong>Referral Campaigns.</strong> We know it and you know it... You do good work, and your customers love you. Let's remind them to tell their friends.",
                "<strong>Return Customer Campaigns.</strong> Having loyal customers is key to a succesful business. We'll make sure your customers feel cared for with special offers.",
                "<strong>Marketing Campaigns At Your Fingertips</strong> Just click a button and we'll take care of the rest. No need to hire a marketing team.",
            ],
            sample: {
                contact: {
                    initials: "SL",
                    name: "Sarah L.",
                    meta: "Past customer · siding",
                },
                messages: [
                    {
                        type: "note",
                        icon: "lu-message-square-text",
                        text: "Spring campaign sent · 9:00 AM",
                    },
                    {
                        type: "out",
                        text: "Hi Sarah, it's Pine Ridge Roofing. Past customers get a free roof check this spring. Want a spot?",
                    },
                    {
                        type: "in",
                        text: "Yes please! My neighbour wants one too.",
                    },
                    {
                        type: "note",
                        icon: "lu-user-plus",
                        text: "2 bookings from this campaign",
                    },
                ],
            },
        },

        {
            thumbnail: Service5,
            title: "Google Business Profile Management",
            description: `Your Google profile is usually the first thing homeowners see. We'll keep it updated, optimized, and looking like you actually care about your business`,
            items: [
                "<strong>Get Found For What You Actually Do.</strong> Customers are already searching for what you do. So we will make sure google has a much clearer picture of what you do and where you do it.",
                "<strong>Stop Looking Like You Closed Down</strong> Old photos and outdated information...Customers see that and move on. We'll keep your profile looking like a real, active business.",
                "<strong>Turn Views Into Phone Calls.</strong> Getting seen is nice. Getting called is better. We'll optimize your profile to make it easy for homeowners to choose you and get in touch.",
                `<strong>We Handle It, You Just Do The Work.</strong> Services, photos, posts, business details... Yeah, we know you'd rather be on a job site. Leave the Google stuff to us. `,
            ],
            sample: {
                contact: {
                    initials: "JP",
                    name: "Jen P.",
                    meta: "Found you on Google",
                },
                messages: [
                    {
                        type: "note",
                        icon: "lu-star",
                        text: "Profile updated · new photos",
                    },
                    {
                        type: "in",
                        text: "Hi, saw your photos on Google. Do you install metal roofs?",
                    },
                    {
                        type: "out",
                        text: "We do! Want a free quote this week? Friday morning is open.",
                    },
                    {
                        type: "note",
                        icon: "lu-user-plus",
                        text: "Saved as a new lead",
                    },
                ],
            },
        },
        // {
        //     thumbnail: Service6,
        //     title: "Local SEO",
        //     description: `"Get me to the top of Google!" We'd love to promise that by Friday. Good SEO takes time but when it kicks in, you stop paying for every lead and start owning them.`,
        //     items: [
        //         "<strong>Stop Paying For Every Single Lead.</strong>Google Ads stop the second you stop paying.  Local SEO keeps bringing in calls long after the work is done. That's the difference.",
        //         `<strong>Show Up When it acually matters.</strong> "Plumber near me." "Roofer in [city]." That's what your next customer is typing right now. We make sure your website is what they find.`,
        //         "<strong>Get Found In More Of The Areas You Serve.</strong> One generic page can only do so much. We build dedicated service and location pages so Google better understands what you do and where you do it.",
        //         `<strong>Turn Google Searches Into Real Opportunities.</strong> Someone who Googled your exact trade in your exact city and clicked your website? They're ready to book. No ad budget. No cost per click. Just the phone ringing. `,
        //     ],
        // },
        {
            thumbnail: ProjectImg1,
            title: "Contractor Business Management App",
            description: `Leads slipping through? Quotes, jobs, invoices and messages all over the place? Follow-ups still in your head and payments you have to chase? We bring it all together in one simple place. <strong>Run your business on Autopilot More jobs. Less admin. Faster pay</strong>`,
            items: [
                "<strong> Know What Needs Your Attention.</strong> Who needs a call? What needs quoting? Which job is next? The important stuff stays right in front of you. No more running the business from memory",
                "<strong> See the Full Story on Every Customer.</strong> Open any customer and see every message, quote, job, and payment connected. No more piecing things together across your phone, email, and notebook.",
                "<strong>Follow-Ups That Happen Without You.</strong> Lead follow-ups, appointment reminders, payment nudges, and review requests, all automatic. Less admin, more done.",
                "<strong>We Set It Up, You Run It.</strong> No tech headaches. We configure everything and walk you through it so you actually use it, not just pay for it.",
            ],
            sample: {
                contact: {
                    initials: "JB",
                    name: "Jake B.",
                    meta: "Customer · roof replacement",
                },
                messages: [
                    {
                        type: "note",
                        icon: "lu-circle-check",
                        text: "Quote accepted · 9:05 AM",
                    },
                    {
                        type: "out",
                        text: "Thanks Jake! You're booked for Monday at 8. We'll text you a reminder the day before.",
                    },
                    {
                        type: "note",
                        icon: "lu-message-square-text",
                        text: "Reminder sent · Sun 6 PM",
                    },
                    { type: "in", text: "Got it, see you tomorrow!" },
                    {
                        type: "note",
                        icon: "lu-circle-check",
                        text: "Invoice paid",
                    },
                ],
            },
        },
    ],
};

export const projects = {
    badge: "Our works",
    title: "Explore our featured projects",
    description: "Websites we've designed and built.",
    viewLabel: "View project",
    imageAlt: "Website design for",
    showMore: "Show more projects",
    dialog: {
        close: "Close project",
        visit: "Visit live site",
        preview: "Project preview, scrollable",
        previous: "Previous project",
        next: "Next project",
        counter: "of",
    },
    items: [
        {
            title: "Project one",
            thumbnail: ProjectImg3,
        },
        {
            title: "Project two",
            thumbnail: ProjectImg1,
        },
        {
            title: "Project three",
            thumbnail: ProjectImg2,
        },
        {
            title: "Project four",
            thumbnail: ProjectImg4,
        },
        {
            title: "Project five",
            thumbnail: ProjectImg5,
        },
    ],
};

export const contractors = {
    badge: "Contractors",
    title: 'Built for <span class="marked-text">all types</span> of contractors',
    // The homepage shows the list in this many sideways rows.
    rows: 3,
    listLabel: "Trades we work with",
    contractors: [
        "Home builders",
        "Custom home builders",
        "Remodelers",
        "Renovation contractors",
        "Design-build firms",
        "Electricians",
        "Ice Management",
        "Handyman services",
        "Property maintenance companies",
        "Facility Maintenance Contractors",
        "EV Charger Installers",
        "Fire Alarm Contractors",
        "Plumbers",
        "HVAC Contractors",
        "Heating Contractors",
        "Air Conditioning Contractors",
        "Boiler & Hydronic Contractors",
        "Gas Fitters",
        "Mechanical Contractors",
        "Roofing Contractors",
        "Siding Contractors",
        "Eavestrough / Gutter Installers",
        "Window & Door Companies",
        "Insulation Contractors",
        "Solar Installers",
        "Foundation Contractors",
        "Masonry Contractors",
        "Brick & Stone Contractors",
        "Waterproofing Contractors",
        "Landscapers",
        "Hardscaping Contractors",
        "Interlock & Paving Contractors",
        "Fence Contractors",
        "Deck Builders",
        "Pool Builders",
        "Pool Service & Maintenance",
        "Taping & Finishing Contractors",
        "Painters",
        "Flooring Contractors",
        "Tile & Stone Installers",
        "Cabinet Makers",
        "Millwork & Finish Carpentry",
        "Garage Door Companies",
        "Home Automation / Smart Home Installers",
        "Security System Installers",
        "Home Theater Installers",
        "Appliance Installers",
        "Restoration Contractors (Fire / Water / Mold)",
        "Mold Remediation",
        "Pressure Washing",
        "Power Washing",
        "Chimney Services",
        "Residential Cleaning",
        "Commercial Cleaning",
        "Junk Removal",
        "Bin / Dumpster Services",
        "Snow Removal",
        "Low Voltage / Data Cabling",
        "Concrete Contractors",
        "Asbestos Abatement",
        "Drywall Contractors",
    ],
};

export const process = {
    badge: "Process",
    title: "What working with us looks like",
    photo: {
        image: ProcessPhoto,
        alt: "A smiling contractor on a phone call outside a house under renovation",
    },
    timeline: "From first call to live in 7–10 days",
    stepsLabel: "Steps of working with Uplift",
    steps: [
        {
            title: "15 minutes demo call",
            time: "15 minutes",
            description: `It's actually a sales call, we just didn't want to scare you. But seriously... we'll answer all your questions, show you any features you have questions about, and show you live client accounts & results.`,
        },
        {
            title: "We build your systems",
            time: "7–10 days",
            description: `Fill out a basic onboarding form with your business details. After we have the correct information, we'll get to work on building your new website & marketing system.`,
        },
        {
            title: "Website & systems delivered",
            time: "Go live",
            description:
                "Your website and systems go live. We show you how everything works so you can start booking jobs right away without changing how you run your business.",
        },
    ],
};

/**
 * Pricing (v3, Jafar 2026-11-27): three plans. Growth is the $100 system; Pro is Growth plus
 * SEO. The plan copy is a placeholder Jafar will rewrite; Pro's price and its
 * "Placeholder:" lines wait for him. No setup fee for now, and monthly billing only, no
 * yearly option (Jafar, 2026-11-28). Phones show
 * the plans as a slider, Growth first. `perks` apply to every plan. `icon` names a symbol
 * in public/sprite.svg.
 */
export const pricing = {
    badge: "Pricing",
    title: "Pick the plan that fits your business",
    description:
        "No contract on any plan. Start small and move up when you're ready.",
    per: "/month",
    includes: "Everything in",
    listLabel: "Price plans",
    swipeHint: "Swipe for more",
    plans: [
        {
            name: "Starter",
            icon: "lu-globe",
            description: "A website that wins trust",
            price: "$50",
            features: [
                "Professional website, built for you",
                "Hosting and updates",
                "Easy to find on Google",
                "Missed call and form leads go to your phone",
                "Help when you need it",
            ],
        },
        {
            name: "Growth",
            icon: "lu-trending-up",
            tag: "Most popular",
            description: "Website plus the marketing that brings jobs",
            price: "$100",
            includes: "Starter",
            features: [
                "Google Business Profile, set up and kept up to date",
                "5-star review requests",
                "Facebook page, set up for you",
                "Missed call text back",
                "One-click offers to past customers",
                "Contractor business app",
            ],
        },
        {
            name: "Pro",
            icon: "lu-search",
            description: "Growth, plus SEO so Google shows you more often",
            price: "$XXX",
            includes: "Growth",
            features: [
                "Show up higher on Google and AI search (SEO)",
                "Placeholder: more of what Pro adds",
                "Placeholder: monthly report in plain words",
            ],
        },
    ],
    cta: "Book a call",
    perks: [
        {
            icon: "ph-file-x",
            title: "No contract",
            description: "Cancel any month. No lock-in.",
        },
        {
            icon: "ph-clock",
            title: "Live in 7–10 days",
            description: "From your first call to a working system.",
        },
        {
            icon: "ph-wrench",
            title: "We handle the tech",
            description: "Setup, updates and help when you need it.",
        },
    ],
};

export const faq = {
    badge: "FAQs",
    title: "Got questions? We’ve the answers",
    cta: "Book a call",
    content: [
        {
            question: "What happen if I decide to cancel my membership?",
            answer: "We'll be extremely sad to see you go, but after a good cry we'll bounce back. However, you will lose access to all the features we set up for you.",
        },
        {
            question: "Can people find my website on Google?",
            answer: "Yes, but in the right way. We build your site with proper on-page SEO, dedicated service pages, and location pages so Google understands exactly what you do and where you work. We also set up review automation, because Google reviews are one of the biggest factors in local rankings. This gives you a strong foundation to rank and convert the traffic you get.",
        },
        {
            question:
                "Why should I spend on a website when word of mouth is already pulling in business?",
            answer: "We might be a bit biased, but here’s the deal: if each of your customers brings in about $500 a year, getting just 2-4 new customers from your website will pay off. We know you’ll see great value from your site. It will help you attract new customers, make it easier for existing customers to refer you, allow you to run ads if you want, and attract bigger clients who value professionalism.",
        },
        {
            question: "Why is your pricing so cheap?",
            answer: "All we care about is keeping you as a customer forever. We believe if we provide you with excellent service at an affordable price you’ll never want to leave us.",
        },
        {
            question: "Do I need to change how I run my business?",
            answer: "No. You keep using your phone like you always have. The system runs in the background and helps you follow up faster without extra work.",
        },
    ],
};

export const cta = {
    title: "Let's build a website and system that actually brings you jobs.",
    description:
        "In this quick strategy call, we will show you everything we do to help you grow your business so you can implement it yourself or let us do it for you.",
    button: "Book a call",
    assurances: ["No contract", "Live in 7–10 days", "We handle the tech"],
};

export const footer = {
    intro: {
        title: `Website design & marketing systems for contractors & home service pros`,
    },
    // Footer column of homepage sections.
    company: {
        title: "Navigation",
        items: [
            { label: "Services", href: "/#services" },
            { label: "Projects", href: "/#projects" },
            { label: "How it works", href: "/#process" },
            { label: "Pricing", href: "/#pricing" },
            { label: "About", href: "/#about" },
            { label: "FAQ", href: "/#faq" },
        ],
    },
    resources: {
        title: "Resources",
        items: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms & Conditions", href: "/terms" },
            { label: "Data deletion", href: "/data-deletion" },
        ],
    },
    contact: {
        title: "Contact",
        email: publicSite.contact.email,
    },
    // Card that sends Uplift clients and crews to the /app download page.
    app: {
        title: "Uplift app",
        note: "For Android 7.0 and newer",
        cta: "Download the app",
        href: "/app",
    },
    backToTop: "Back to top",
};

// Shared labels for the header, the phone menu and the phone "Book a call" bar.
export const navigation = {
    openLabel: "Open menu",
    closeLabel: "Close menu",
    menuLabel: "Menu",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    // Header links (desktop); the phone menu uses footer.company.items.
    items: [
        { label: "Services", href: "/#services" },
        { label: "Projects", href: "/#projects" },
        { label: "How it works", href: "/#process" },
        { label: "Pricing", href: "/#pricing" },
        { label: "About", href: "/#about" },
        { label: "FAQ", href: "/#faq" },
    ],
    // Sign-in to the Uplift app for existing clients (Jafar, 2026-11-17).
    login: { label: "Log in", href: "https://app.upliftcontractor.com" },
    getApp: { label: "Get the app", href: "/app" },
    assurances: ["No contract", "Live in 7–10 days"],
};

// Public legal copy, approved source: docs/legal-pages-update.md.
export const legalPages = {
    privacy: {
        title: "Privacy Policy",
        description:
            "What we collect, why we need it, and what you can ask us to do with it.",
        eyebrow: "Legal · Last updated 24 November 2026",
        path: "/privacy",
        sections: [
            {
                id: "privacy-who-we-are",
                title: "Who we are",
                body: '<p>Uplift Contractor is a CRM and marketing platform for contractors, run by Jafar Khan from Savar, Dhaka. If you have a question about your information, email <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a> or call <a href="tel:+8801834969563">+8801834969563</a>.</p>\n<p>Contractors use our platform to keep in touch with their own customers. When they do, the contractor decides what to keep about those customers. We store it for them and use it only to run the service they signed up for.</p>',
            },
            {
                id: "privacy-what-we-collect",
                title: "What we collect",
                body: "<ul><li><strong>What you tell us.</strong> Your name, business name, email, phone number and anything you write to us.</li><li><strong>What you put in the platform.</strong> Your customers, jobs, quotes, invoices, forms and messages, entered by you or your team.</li><li><strong>Facebook Messenger messages,</strong> if your business connects a Facebook Page. The details are below.</li><li><strong>Payment status.</strong> We know whether a payment went through. Card numbers are typed on Stripe's page and never reach us.</li><li><strong>Security basics.</strong> IP address, browser and device type, and spam-check results, so we can keep the site and your account safe.</li></ul>",
            },
            {
                id: "privacy-how-we-use-it",
                title: "How we use it",
                body: "<p>To run the platform, answer your questions, manage accounts and payments, deliver your messages, keep the service secure, and meet our legal duties.</p>\n<p>We don't sell anyone's information. This website has no Google Analytics, ad pixels, Hotjar or similar tracking.</p>",
            },
            {
                id: "privacy-facebook-messenger",
                title: "Facebook Messenger",
                body: "<p>A contractor can connect their business's Facebook Page so their team can read and answer Messenger chats in the same inbox as their texts and emails.</p>\n<p><strong>When a Page is connected,</strong> Facebook gives us the Page's name and ID, the permissions the contractor approved, and a key that lets us send and receive messages for that Page. We keep the key encrypted.</p>\n<p><strong>When someone messages that Page,</strong> we receive the message, the time it was sent, a note of any photo or file attached, and an ID number Facebook creates for that person on that Page only. We also see whether the contractor's replies were delivered and read. We receive the person's name and profile photo only if Facebook allows it; until then they appear as \"Facebook user\".</p>\n<p><strong>We use this only</strong> to show the contractor their conversations, send the replies their team writes, and keep the connection working. People write every reply. We don't use Messenger data for ads, we don't sell it, and we follow Meta's Platform Terms.</p>\n<p><strong>When a contractor disconnects the Page,</strong> new messages stop coming in and we erase the key at once. Earlier conversations stay in the contractor's records, like their other customer notes, until the contractor deletes them. The contractor can also remove our access from Facebook: Settings → Business Integrations → Uplift Contractor → Remove.</p>\n<p>To have your Messenger messages deleted, see our <a href=\"/data-deletion\">Data deletion</a> page.</p>",
            },
            {
                id: "privacy-the-uplift-phone-app",
                title: "The Uplift phone app",
                body: '<p>Contractors and their teams can use the Uplift app on Android phones. It asks for each permission only when the feature needs it, and saying no never stops the rest of the app working.</p><ul><li><strong>Location.</strong> Read only at the moment someone clocks in or out or starts or ends a visit, and only while the app is open. It is saved with that time entry for their business. The app never tracks anyone in the background. With location off, times are saved without a place.</li><li><strong>Camera and microphone.</strong> Used only when you take photos or videos of your work, or call a customer from your business number.</li><li><strong>Calls and voicemail.</strong> If a business turns on call recording, callers hear a notice first, and the call is recorded. Callers can also leave voicemails. Recordings and voicemails can be turned into written transcripts by Twilio. They belong to that business, only its team can open them, and they are handled like its other customer records.</li><li><strong>Contacts.</strong> Read only when you choose "Add from contacts", and then only the one contact you pick.</li><li><strong>Notifications.</strong> Sent through Google Firebase, so you hear about new messages, calls and jobs.</li><li><strong>Work saved with no signal</strong> stays on the phone until it uploads, and is removed from the phone when you sign out.</li></ul><p>The app has no ads and no tracking for advertising. Everything it sends goes to your business\'s account, under the same rules as the rest of this page.</p>',
            },
            {
                id: "privacy-who-helps-us-run-the-service",
                title: "Who helps us run the service",
                body: "<ul><li>Supabase stores accounts, forms and customer records.</li><li>Cloudflare protects the website, checks for spam, delivers pages and stores files.</li><li>Brevo and Amazon SES send and receive email.</li><li>Twilio sends and receives text messages for contractors.</li><li>Twilio also connects calls made and received in the Uplift app, and turns call recordings and voicemails into written transcripts.</li><li>Google Firebase delivers notifications to the Uplift app.</li><li>Meta carries Facebook Messenger messages for contractors who connect a Page.</li><li>Stripe handles online payments.</li><li>Mapbox powers maps and address lookups.</li></ul>\n<p>If we add a company that will handle real customer information, we update this list first.</p>",
            },
            {
                id: "privacy-text-messages-from-uplift-contractor",
                title: "Text messages from Uplift Contractor",
                body: '<div class="legal-page__notice"><p>We don\'t send our own text messages yet. If we start the Uplift Contractor SMS Program, joining will be optional and never required to buy from us. We will not sell or share SMS consent or phone numbers with third parties or affiliates for their marketing.</p></div>\n<p>Once it runs, people who opt in may get account, support, appointment, service and promotional messages. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Full rules are in the SMS Program section of our <a href="/terms#sms-program">Terms</a>.</p>',
            },
            {
                id: "privacy-how-long-we-keep-it-and-how-we-protect-it",
                title: "How long we keep it, and how we protect it",
                body: "<p>We keep information while we need it to run the service, follow the law, settle disputes and enforce our agreements. We use access controls and encryption, and keys for connected accounts such as Facebook Pages are always stored encrypted. When information is deleted, copies can remain in our encrypted backups for about 15 days, used only to recover from a failure, until they are removed automatically. No system is perfectly secure, but we work to keep yours safe.</p>",
            },
            {
                id: "privacy-your-choices",
                title: "Your choices",
                body: '<p>If you\'re a customer of a contractor who uses our platform, ask that contractor first. They can give you a copy of your information or delete it, right in the platform.</p>\n<p>You can also ask us to see, correct or delete the information we hold about you. Email <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a> and we will answer within 30 days. Some records, such as invoices, may need to be kept for legal reasons; if so, we tell you which and why.</p>\n<p>Our <a href="/data-deletion">Data deletion</a> page has the steps, including for Facebook Messenger messages.</p>',
            },
            {
                id: "privacy-changes",
                title: "Changes",
                body: "<p>When our practices change, we update this page and the date at the top.</p>",
            },
        ],
    },
    terms: {
        title: "Terms & Conditions",
        description:
            "The rules for using the Uplift Contractor website, platform and services.",
        eyebrow: "Legal · Last updated 2 December 2026",
        path: "/terms",
        sections: [
            {
                id: "terms-our-services-and-your-account",
                title: "Our services and your account",
                body: "<p>We build websites and provide a CRM, marketing and messaging tools for contractors and home service businesses. What you get, and what it costs, is set out in your order form, plan or agreement.</p>\n<p>Your Uplift support team can work in your account whenever needed, to set things up and fix problems for you. Anything they change is marked “Uplift support”, so you can always see what was done for you.</p>\n<p>Keep your account details accurate and your login private. You are responsible for what people on your team do in your account.</p>",
            },
            {
                id: "terms-using-the-platform-fairly",
                title: "Using the platform fairly",
                body: "<p>You're responsible for the contacts, information and messages you put in the platform, and for having permission to use them. Follow the law, phone carrier rules, and the rules of any service you connect.</p>\n<p>Don't use the platform to send unlawful, misleading, abusive, fraudulent or unwanted messages, to break into anything, to disrupt the service, or to harm anyone.</p>",
            },
            {
                id: "terms-facebook-messenger",
                title: "Facebook Messenger",
                body: "<p>By connecting a Facebook Page, you confirm you're allowed to manage it and agree to follow Meta's Terms, Messenger Platform Policy and Community Standards. Facebook lets a business reply only within 24 hours of the customer's last message, so the platform blocks later replies. Don't send promotions outside that window. You can disconnect the Page whenever you like. Our <a href=\"/privacy\">Privacy Policy</a> explains how we handle Messenger messages.</p>",
            },
            {
                id: "terms-payments-and-cancelling",
                title: "Payments and cancelling",
                body: "<p>Prices, billing dates and renewals are in your order form, plan or agreement. Cards are paid on Stripe's secure page.</p>\n<p>To cancel, or to check when a cancellation takes effect, email <a href=\"mailto:info@upliftcontractor.com\">info@upliftcontractor.com</a>. Cancelling doesn't remove fees already owed under your agreement.</p>",
            },
            {
                id: "terms-uplift-contractor-sms-program",
                title: "Uplift Contractor SMS Program",
                body: '<div class="legal-page__notice"><p>Not active yet. These rules apply once we start it.</p></div>\n<p>By ticking a separate, optional SMS box where you enter your phone number, you agree to receive text messages from Uplift Contractor. You never have to agree in order to buy from us or use our services.</p>\n<ul><li>Message types: account, support, appointment, service and promotional messages.</li><li>Frequency: message frequency varies.</li><li>Cost: message and data rates may apply.</li><li>Opt out: reply STOP at any time.</li><li>Help: reply HELP, or contact <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a> or <a href="tel:+8801834969563">+8801834969563</a>.</li><li>Privacy: SMS consent and phone numbers are not sold or shared with third parties or affiliates for their marketing.</li><li>Carriers are not liable for delayed or undelivered messages.</li></ul>\n<p>See our <a href="/privacy">Privacy Policy</a> for how we handle your data.</p>',
                anchor: "sms-program",
            },
            {
                id: "terms-other-companies-services",
                title: "Other companies' services",
                body: '<p>Some features rely on other companies for payments, email, text messages, Facebook Messenger, maps, hosting, security and storage. Their service and terms can affect those features. Our <a href="/privacy">Privacy Policy</a> lists who they are.</p>',
            },
            {
                id: "terms-changes-and-questions",
                title: "Changes and questions",
                body: '<p>When these terms change, we update this page and the date at the top. Questions: <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a>.</p>',
            },
        ],
    },
    data_deletion: {
        title: "Data deletion",
        description:
            "How to get a copy of your information or have it deleted, whether you're a customer of a business that uses Uplift Contractor, someone who messaged a business on Facebook, or a business on our platform.",
        eyebrow: "Legal · Last updated 30 November 2026",
        path: "/data-deletion",
        sections: [
            {
                id: "data-deletion-youre-a-customer-of-a-business-that-uses-uplift-contractor",
                title: "You're a customer of a business that uses Uplift Contractor",
                body: "<p>Contractors use our platform to keep records of their own customers, and the contractor decides what happens to those records. So the quickest way is to ask the business you dealt with. In Uplift Contractor it can:</p>\n<ul><li>send you a copy of everything it holds about you, including your messages and files;</li><li>delete your information permanently.</li></ul>\n<p>A few things stay after a delete:</p>\n<ul><li><strong>Invoices and payments,</strong> because tax law says businesses must keep them.</li><li><strong>Your \"don't contact me\" choice.</strong> If you asked the business to stop texting or emailing you, we keep a scrambled code of your phone number or email, with no name, so no one texts or emails you again by mistake.</li></ul>\n<p>If you can't reach the business, or it doesn't answer, email us. We pass your request to the business, or act on it ourselves if the business has closed or doesn't reply.</p>",
            },
            {
                id: "data-deletion-you-messaged-a-business-on-facebook",
                title: "You messaged a business on Facebook",
                body: '<p>If that business uses Uplift Contractor, your messages are stored in its inbox with us. To have them deleted:</p>\n<ol><li>Email <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a> with the subject "Delete my data".</li><li>Tell us which Facebook Page you messaged, the name on your Facebook account, and roughly when.</li><li>We delete your messages and the Facebook ID linked to them, email you to confirm, and let the business know.</li></ol>\n<p>You can also ask the business itself. It can delete your conversation from its inbox straight away.</p>',
            },
            {
                id: "data-deletion-your-business-uses-uplift-contractor",
                title: "Your business uses Uplift Contractor",
                body: "<p>Owners and admins can do all of this themselves. Other team members can if you give them permission in Team access.</p>\n<ul><li><strong>Delete a customer.</strong> On the customer's page, open the <strong>⋯</strong> menu and choose <strong>Delete client</strong>. For 30 days you can bring them back from <strong>Recently Deleted</strong>, with everything as it was. After that they are deleted for good.</li><li><strong>Delete a customer at once,</strong> when they asked you to. In the same box, press <strong>They asked us to delete their information</strong> and type the customer's name to confirm. This can't be undone, and you get a receipt to send them.</li><li><strong>Delete a conversation.</strong> In the inbox, open the conversation's <strong>⋯</strong> menu and choose <strong>Delete conversation</strong>. It's gone for your whole team and can't be undone. The customer keeps their own copy on their phone, in their email or on Facebook.</li><li><strong>Give a customer a copy.</strong> On the customer's page, open the <strong>⋯</strong> menu and choose <strong>Download client data</strong>.</li><li><strong>Download everything.</strong> Settings → Data &amp; privacy → <strong>Export all business data</strong> (owner only). We email you a link when the package is ready.</li><li><strong>Disconnect your Facebook Page.</strong> Settings → Communications → Messenger → <strong>Disconnect</strong>. Messages stop and we erase the Page's key at once. To remove us from Facebook as well: Facebook Settings → Business Integrations → Uplift Contractor → Remove.</li></ul>\n<p>Invoices and payments stay after any delete, because tax law says you must keep them.</p>",
            },
            {
                id: "data-deletion-delete-your-uplift-app-account",
                title: "Delete your Uplift app account",
                body: '<p>This is for anyone who signs in to the Uplift Contractor app or website: business owners and their team members.</p>\n<ol><li>Email <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a> from the email address you sign in with, with the subject "Delete my account".</li><li>Or ask your business owner. They can remove you in Settings → Team: open your name, choose <strong>Deactivate</strong>, then <strong>Permanently remove</strong>.</li></ol>\n<p><strong>What we delete:</strong> your login, name, phone number and profile photo, within 30 days.</p>\n<p><strong>What stays:</strong> work you did for the business, such as jobs, notes, photos and time entries, stays with that business, because it belongs to their records. Invoices and payments stay because tax law says businesses must keep them.</p>',
            },
            {
                id: "data-deletion-anything-else",
                title: "Anything else",
                body: '<p>To get a copy of, or delete, any other information we hold about you, email <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a>.</p>',
            },
            {
                id: "data-deletion-what-happens-next",
                title: "What happens next",
                body: '<ul><li>We reply within 3 business days and finish within 30 days.</li><li>We may ask you to prove it\'s you, so no one else can see or delete your information.</li><li>If your request is about a business\'s customer records, we pass it to that business and tell you we\'ve done so.</li><li>We keep a short note that your request was made and completed, plus anything the law says we must keep.</li></ul>\n<p>Questions? <a href="mailto:info@upliftcontractor.com">info@upliftcontractor.com</a> · <a href="tel:+8801834969563">+8801834969563</a></p>',
            },
        ],
    },
};

// "Download the app" page at /app. Approved design: design.pen, 16 November 2026.
// Master copy of the install steps: CRM project, docs/plans/android-phone-app/getting-the-app.md.
// If the step wording changes here, update that master copy too.
export const appDownload = {
    path: "/app",
    metaTitle: "Download the Uplift app for Android",
    metaDescription:
        "Download the Uplift Contractor app for Android and follow three short steps to install it. Sign in with your Uplift account.",
    eyebrow: "Uplift for Android",
    title: "Get the Uplift app",
    lead: "This is the Uplift app for Android phones. Sign in with your Uplift account, the same one you use on the computer.",
    download: {
        label: "Download the app",
        url: "https://app.upliftcontractor.com/api/phone-app/download",
        requirement: "For Android 7.0 and newer",
    },
    iphone: "On an iPhone? The app is Android only for now.",
    qr: {
        heading: "On a computer?",
        image: AppDownloadQr,
        alt: "QR code that opens the Uplift app download",
        caption: "Scan with your Android phone's camera",
        note: "It opens the same download on your phone.",
    },
    guide: {
        title: "How to install",
        intro: "The app isn't on Google Play yet, so Android asks a few extra questions the first time. Here's what to tap, in the order you'll see it.",
        tapsLabel: "What to tap",
        steps: [
            {
                title: "Chrome may say “File might be harmful”",
                body: "Tap <strong>Download anyway</strong>. The file is safe. Chrome says this for every app that isn't from Google Play.",
                taps: ["Download anyway"],
            },
            {
                title: "Allow installs from this source",
                body: "Open the downloaded file. The first time, Android says your phone isn't allowed to install apps from this source. Tap <strong>Settings</strong>, turn on <strong>Allow from this source</strong>, then go back and tap <strong>Install</strong>.",
                taps: ["Settings", "Allow from this source", "Install"],
            },
            {
                tag: "Samsung phones only",
                title: "If Auto Blocker blocks the app",
                body: "Open <strong>Settings › Security and privacy › Auto Blocker</strong>, turn it off, and install again. You can turn it back on afterwards.",
                taps: ["Auto Blocker: Off", "Install"],
            },
        ],
    },
    after: {
        title: "After installing",
        body: "Open Uplift and sign in with the same email and password you use on the computer. From then on the app updates itself, so you never need this page again.",
    },
    help: {
        lead: "Need help? Contact Uplift support at",
        joiner: "or",
        tail: ", and we'll set it up for you.",
    },
};
