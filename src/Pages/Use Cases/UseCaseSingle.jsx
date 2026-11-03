import React, { useState } from "react";
import { motion, useViewportScroll, useTransform } from "framer-motion";
import { useParams } from "react-router-dom";
import { blogPosts } from "./useCasePost"; // Import posts or use centralized store
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";
import {
    FaFacebookF,
    FaXTwitter,
    FaLinkedinIn,
    FaInstagram,
    FaYoutube,
    FaLink,
} from "react-icons/fa6";
import {
    ArrowRight,
    Bean,
    Check,
    Coffee,
    Gem,
    KeyRound,
    MapPin,
    Monitor,
    PackageCheck,
    ShoppingCart,
    Smartphone,
    Star,
    Target,
} from "lucide-react";
import RelatedPost from "./RelatedPost";
import SEO from "../../Components/SEO";



const UseCaseSingle = () => {
    const { slug } = useParams();
    const post = blogPosts.find((p) => p.slug === slug);
    const [copied, setCopied] = useState(false);

const socials = [
    {
        icon: <FaFacebookF />,
        color: "bg-blue-600",
        link: "https://www.facebook.com/VebsignsTechnologies/",
    },
    {
        icon: <FaXTwitter />,
        color: "bg-black",
        link: "https://x.com/vebsigns",
    },
    {
        icon: <FaLinkedinIn />,
        color: "bg-blue-700",
        link: "https://www.linkedin.com/company/vebsigns/",
    },
    {
        icon: <FaInstagram />,
        color: "bg-pink-600",
        link: "https://www.instagram.com/vebsigns/",
    },
    {
        icon: <FaYoutube />,
        color: "bg-red-600",
        link: "https://www.youtube.com/channel/UC1vWQgIJIrHZcrjKL-eTsiQ",
    },
    {
        icon: <FaLink />,
        color: "bg-gray-500",
        copy: true,
    },
];
    const { scrollY } = useViewportScroll();
    const y = useTransform(scrollY, [0, 300], [0, 300]); // adjust scroll range
    const challengeIcons = [Bean, Coffee, Star, Gem];
    const coffeeExperienceIcons = [Bean, Coffee, Gem, Star];
    const coffeeExperienceStages = [
        { title: "Premium sourcing", detail: "Quality beans, thoughtfully selected" },
        { title: "Careful roasting", detail: "Flavour brought to its best" },
        { title: "Traditional brewing", detail: "Crafted with skill and care" },
        { title: "Modern café", detail: "A welcoming guest experience" },
    ];
    const coffeeBenefitIcons = [Coffee, Gem, Star, Bean, ArrowRight];
    const renderContentBlock = (block, index) => {
        const isChallengeHeading =
            post.challengeSection &&
            block.type === "heading" &&
            block.content.includes("Challenges & Objectives");
        const isChallengeList =
            post.challengeSection &&
            block.type === "list" &&
            post.content[index - 1]?.content.includes("Challenges & Objectives");
        const isCoffeeExperienceHeading =
            block.type === "heading" &&
            block.content.includes("Solution Architecture & Coffee Experience");
        const isCoffeeExperienceParagraph =
            block.type === "paragraph" &&
            post.content[index - 1]?.content.includes(
                "Solution Architecture & Coffee Experience"
            );
        const isCoffeeBenefitsHeading =
            block.type === "heading" &&
            block.content.includes("Benefits & Impact") &&
            post.content[index - 2]?.content.includes(
                "Solution Architecture & Coffee Experience"
            );
        const isCoffeeBenefitsList =
            block.type === "list" &&
            post.content[index - 1]?.content.includes("Benefits & Impact") &&
            post.content[index - 3]?.content.includes(
                "Solution Architecture & Coffee Experience"
            );
        const coffeeBenefitItems = (
            post.content[index + 1]?.content.match(/<li>([\s\S]*?)<\/li>/g) ?? []
        ).map((item) => item.replace(/^<li>|<\/li>$/g, ""));

        if (isChallengeList || isCoffeeExperienceParagraph || isCoffeeBenefitsList) return null;

        if (isCoffeeExperienceHeading) {
            return (
                <section
                    key={index}
                    className="relative -mx-6 overflow-hidden px-6 py-10 sm:px-10 md:px-12 md:py-14"
                    style={{ backgroundColor: post.coffeeSections.colors.experienceBackground }}
                >
                    <div
                        aria-hidden="true"
                        className="absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-20"
                        style={{ backgroundColor: post.coffeeSections.colors.decoration }}
                    />
                    <div className="relative z-10 grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
                        <div>
                            <p
                                className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em]"
                                style={{ color: post.coffeeSections.colors.eyebrow }}
                            >
                                From origin to table
                            </p>
                            <h2
                                className="max-w-lg text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"
                                style={{ color: post.coffeeSections.colors.heading }}
                            >
                                Solution Architecture{" "}
                                <span style={{ color: post.coffeeSections.colors.accent }}>&</span>
                                <br />
                                Coffee Experience
                            </h2>
                        </div>
                        <div
                            className="text-base leading-relaxed sm:text-lg"
                            style={{ color: post.coffeeSections.colors.body }}
                            dangerouslySetInnerHTML={{
                                __html: post.content[index + 1]?.content ?? "",
                            }}
                        />
                    </div>
                    <div className="relative z-10 mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {coffeeExperienceStages.map((stage, stageIndex) => {
                            const StageIcon = coffeeExperienceIcons[stageIndex];

                            return (
                                <div
                                    key={stage.title}
                                    className="rounded-2xl border p-5"
                                    style={{
                                        borderColor: post.coffeeSections.colors.cardBorder,
                                        backgroundColor: post.coffeeSections.colors.cardBackground,
                                    }}
                                >
                                    <div className="mb-5 flex items-center justify-between">
                                        <span
                                            className="flex h-11 w-11 items-center justify-center rounded-full"
                                            style={{
                                                backgroundColor: post.coffeeSections.colors.iconBackground,
                                                color: post.coffeeSections.colors.iconForeground,
                                            }}
                                        >
                                            <StageIcon size={22} strokeWidth={2} />
                                        </span>
                                        <span
                                            className="text-sm font-extrabold tracking-widest"
                                            style={{ color: post.coffeeSections.colors.accent }}
                                        >
                                            0{stageIndex + 1}
                                        </span>
                                    </div>
                                    <h3
                                        className="text-lg font-bold"
                                        style={{ color: post.coffeeSections.colors.heading }}
                                    >
                                        {stage.title}
                                    </h3>
                                    <p
                                        className="mt-2 text-sm leading-relaxed"
                                        style={{ color: post.coffeeSections.colors.body }}
                                    >
                                        {stage.detail}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>
            );
        }

        if (isCoffeeBenefitsHeading) {
            return (
                <section
                    key={index}
                    className="relative -mx-6 overflow-hidden px-6 py-10 sm:px-10 md:px-12 md:py-14"
                    style={{ backgroundColor: post.coffeeSections.colors.benefitsBackground }}
                >
                    <div className="relative z-10 mb-8 flex items-end justify-between gap-6">
                        <div>
                            <p
                                className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em]"
                                style={{ color: post.coffeeSections.colors.eyebrow }}
                            >
                                The difference in every cup
                            </p>
                            <h2
                                className="text-3xl font-extrabold tracking-tight sm:text-4xl"
                                style={{ color: post.coffeeSections.colors.heading }}
                            >
                                Benefits <span style={{ color: post.coffeeSections.colors.accent }}>&</span> Impact
                            </h2>
                        </div>
                        <Coffee
                            aria-hidden="true"
                            className="hidden shrink-0 sm:block"
                            size={42}
                            strokeWidth={1.5}
                            style={{ color: post.coffeeSections.colors.accent }}
                        />
                    </div>
                    <div className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {coffeeBenefitItems.map((item, itemIndex) => {
                            const BenefitIcon =
                                coffeeBenefitIcons[itemIndex % coffeeBenefitIcons.length];

                            return (
                                <article
                                    key={itemIndex}
                                    className="rounded-2xl border p-5 sm:p-6"
                                    style={{
                                        borderColor: post.coffeeSections.colors.cardBorder,
                                        backgroundColor: post.coffeeSections.colors.cardBackground,
                                    }}
                                >
                                    <div
                                        className="mb-5 flex h-11 w-11 items-center justify-center rounded-full"
                                        style={{
                                            backgroundColor: post.coffeeSections.colors.iconBackground,
                                            color: post.coffeeSections.colors.iconForeground,
                                        }}
                                    >
                                        <BenefitIcon size={21} strokeWidth={1.8} />
                                    </div>
                                    <div
                                        className="text-sm leading-relaxed [&_strong]:mb-2 [&_strong]:block [&_strong]:text-base [&_strong]:font-extrabold"
                                        style={{ color: post.coffeeSections.colors.body }}
                                        dangerouslySetInnerHTML={{ __html: item }}
                                    />
                                </article>
                            );
                        })}
                    </div>
                </section>
            );
        }

        if (isChallengeHeading) {
            return (
                <section
                    key={index}
                    className="relative -mx-6 overflow-hidden px-6 py-12 sm:px-10 md:px-12"
                    style={{
                        backgroundColor: post.challengeSection.colors.background,
                    }}
                >
                    <div className="mb-8 flex items-center gap-4">
                        <div
                            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
                            style={{
                                backgroundColor: post.challengeSection.colors.accent,
                                color: post.challengeSection.colors.accentForeground,
                            }}
                        >
                            <Target size={30} strokeWidth={2.5} />
                        </div>
                        <div
                            className="h-px w-28"
                            style={{ backgroundColor: post.challengeSection.colors.accent }}
                        />
                    </div>
                    <h2
                        className="mb-8 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                        style={{ color: post.challengeSection.colors.heading }}
                    >
                        Challenges{" "}
                        <span style={{ color: post.challengeSection.colors.accent }}>&</span>
                        <br />
                        Objectives
                    </h2>
                    <ul className="max-w-3xl space-y-5">
                        {post.challengeSection.items.map((item, itemIndex) => {
                            const ChallengeIcon =
                                challengeIcons[itemIndex % challengeIcons.length];

                            return (
                                <li
                                    key={item}
                                    className="flex items-center gap-5 text-lg leading-snug sm:text-xl"
                                    style={{ color: post.challengeSection.colors.heading }}
                                >
                                    <span
                                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                                        style={{
                                            backgroundColor:
                                                post.challengeSection.colors.iconBackground,
                                            color:
                                                post.challengeSection.colors.iconForeground,
                                        }}
                                    >
                                        <ChallengeIcon size={34} strokeWidth={1.8} />
                                    </span>
                                    <span
                                        className="h-12 w-px shrink-0"
                                        style={{
                                            backgroundColor:
                                                post.challengeSection.colors.divider,
                                        }}
                                    />
                                    <span>{item}</span>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            );
        }

        switch (block.type) {
            case "heading":
                return (
                    <h2
                        key={index}
                        className="text-2xl font-bold text-gray-900 my-4"
                        dangerouslySetInnerHTML={{ __html: block.content }}
                    />
                );

            case "paragraph":
                return (
                    <p
                        key={index}
                        className="text-lg leading-relaxed my-2"
                        dangerouslySetInnerHTML={{ __html: block.content }}
                    />
                );

            case "list":
                return (
                    <ul
                        key={index}
                        className="mt-6 space-y-3 text-lg"
                        dangerouslySetInnerHTML={{ __html: block.content }}
                    />
                );

            case "dropcap":
                return (
                    <p
                        key={index}
                        className="mt-8 text-lg leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: block.content }}
                    />
                );

            default:
                return null;
        }
    };


    if (!post) return <div>Use case not found.</div>;
    return (
        <div>
            <SEO
                title="IT, IoT, AI & Automation Use Cases | Vebsigns Technologies"
                description="Explore real-world applications of IT, IoT, AI, and automation technologies across various industries. Discover how Vebsigns Technologies drives innovation, efficiency, and digital transformation through tailored solutions."
                keywords="IT use cases, IoT use cases, AI use cases, automation solutions, Vebsigns Technologies, industry applications, smart manufacturing, predictive maintenance, digital transformation"
                canonical="https://vebsigns.com/use-cases"
            />
            <Header />

            <section className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 py-20 px-6">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch gap-10">
                    <div className="flex flex-col md:flex-row items-center gap-10 mt-10">

                        {/* Left Content */}
                        <div className="bg-blue-600 text-white rounded-2xl p-8 flex flex-col justify-between md:w-1/2">
                            {/* Categories */}
                            <div className="flex gap-3 mb-4">
                                {post.category.map((cat, index) => (
                                    <span
                                        key={index}
                                        className="bg-white text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mr-1"
                                    >
                                        {cat}
                                    </span>
                                ))}

                            </div>

                            {/* Title */}
                            <h2 className="text-3xl md:text-4xl font-bold leading-snug">
                                {post.title}
                            </h2>

                            {/* Excerpt */}
                            <p className="mt-4 text-sm opacity-90">
                                {post.excerpt}
                            </p>

                            {/* Author & Date */}
                            {/* <div className="mt-6 flex items-center gap-2 text-sm">
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                    alt="Author"
                                    className="w-6 h-6 rounded-full"
                                />
                                <p>
                                    Posted by <span className="font-semibold">{post.author}</span> on{" "}
                                    <span className="opacity-80">{post.date}</span>
                                </p>
                            </div> */}
                        </div>

                        {/* Right Image */}
                        <div className="relative md:w-1/2">

                            {/* <svg
                            viewBox="0 0 350 180"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-full h-auto"
                            preserveAspectRatio="xMidYMid slice"
                            role="img"
                            aria-labelledby="title"
                        >
                            <title id="title">{post.title}</title>

                            <defs>
                                <pattern
                                    id="imgPattern"
                                    patternUnits="objectBoundingBox"
                                    width="1"
                                    height="1"
                                >
                                    <image
                                        href={post.image}
                                        x="0"
                                        y="0"
                                        width="350"
                                        height="180"
                                        preserveAspectRatio="xMidYMid slice"
                                    />
                                </pattern>
                            </defs>

                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M350 15C350 6.71573 343.284 0 335 0H15C6.71573 0 0 6.71573 0 15V165C0 173.284 6.71573 180 15 180H275C283.284 180 290 173.284 290 165V135C290 126.716 296.716 120 305 120H335C343.284 120 350 113.284 350 105V15Z"
                                fill="url(#imgPattern)"
                            />
                        </svg> */}
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-auto rounded-[15px] object-cover"
                            />


                        </div>
                    </div>

                </div>
            </section>
            <section className="max-w-8xl mx-auto px-6 py-16 flex gap-12">
                {/* Sidebar Socials */}
                {/* Sidebar Socials */}
{/* <motion.div
    className="hidden md:flex shrink-0 flex-col gap-5"
    style={{ y }}
>
    {socials.map((item, index) =>
        item.copy ? (
            <div key={index} className="relative">
                <motion.button
                    type="button"
                    onClick={async () => {
                        try {
                            await navigator.clipboard.writeText(
                                window.location.href
                            );

                            setCopied(true);

                            setTimeout(() => {
                                setCopied(false);
                            }, 1500);
                        } catch (error) {
                            console.error(
                                "Failed to copy link:",
                                error
                            );
                        }
                    }}
                    aria-label="Copy use case link"
                    className={`w-12 h-12 flex items-center justify-center rounded-full text-white ${item.color}`}
                    whileHover={{
                        scale: 1.2,
                        rotate: 10,
                    }}
                    whileTap={{
                        scale: 0.9,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                    }}
                >
                    {item.icon}
                </motion.button>

                {copied && (
                    <span className="absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-gray-800 px-2 py-1 text-xs text-white shadow-md">
                        Copied!
                    </span>
                )}
            </div>
        ) : (
            <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Vebsigns on ${
                    index === 0
                        ? "Facebook"
                        : index === 1
                        ? "X"
                        : index === 2
                        ? "LinkedIn"
                        : index === 3
                        ? "Instagram"
                        : "YouTube"
                }`}
                className={`w-12 h-12 flex items-center justify-center rounded-full text-white ${item.color}`}
                whileHover={{
                    scale: 1.2,
                    rotate: 10,
                }}
                whileTap={{
                    scale: 0.9,
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                }}
            >
                {item.icon}
            </motion.a>
        )
    )}
</motion.div> */}

                {/* Blog Content */}
                <div className="blog-content min-w-0 max-w-none flex-1 px-6 py-10 text-gray-800">
                    {(post.contentHero || post.overview) && (
                        <section
                            className="relative isolate -mx-6 overflow-hidden rounded-3xl px-6 py-10 sm:px-10 md:px-12"
                            style={{
                                backgroundColor:
                                    (post.contentHero && post.contentHero.colors.background) ||
                                    (post.overview && post.overview.colors.background) ||
                                    "transparent",
                                color:
                                    (post.contentHero && post.contentHero.colors.foreground) ||
                                    (post.overview && post.overview.colors.heading) ||
                                    "inherit",
                            }}
                        >
                            <div
                                aria-hidden="true"
                                className="absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full"
                                style={{
                                    backgroundColor:
                                        (post.contentHero &&
                                            post.contentHero.colors.decoration) ||
                                        (post.overview && post.overview.colors.decoration) ||
                                        "transparent",
                                }}
                            />
                            <div
                                aria-hidden="true"
                                className="absolute -bottom-24 -left-20 -z-10 h-40 w-40 rounded-full"
                                style={{
                                    backgroundColor:
                                        (post.contentHero &&
                                            post.contentHero.colors.decorationAccent) ||
                                        (post.overview &&
                                            post.overview.colors.decorationAccent) ||
                                        "transparent",
                                }}
                            />
                            {post.contentHero && (
                                <div className="relative grid items-center gap-8 md:grid-cols-2 md:gap-6">
                                    <div>
                                        <p
                                            className="mb-4 text-2xl font-extrabold uppercase tracking-[0.18em]"
                                            style={{ color: post.contentHero.colors.accent }}
                                        >
                                            {post.contentHero.eyebrow}
                                        </p>
                                        <h2 className="text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
                                            {post.contentHero.title}
                                        </h2>
                                        <p
                                            className="mt-5 text-base leading-relaxed sm:text-lg"
                                            style={{ color: post.contentHero.colors.muted }}
                                        >
                                            {post.contentHero.description}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-center">
                                        <img
                                            src={post.contentHero.image}
                                            alt={post.contentHero.title}
                                            className="h-auto max-h-[450px] w-full object-contain"
                                        />
                                    </div>
                                </div>
                            )}
                    {post.overview && (
                        <section className={`relative ${post.contentHero ? "mt-10 pt-10" : "py-2"}`}>
                            <div className="mb-8">
                                <p
                                    className="mb-3 text-2xl font-extrabold uppercase tracking-[0.18em]"
                                    style={{ color: post.overview.colors.accent }}
                                >
                                    Overview
                                </p>
                            </div>
                            <aside
                                className="rounded-2xl border p-5 sm:p-7"
                                style={{
                                    backgroundColor: post.overview.colors.cardBackground,
                                    borderColor: post.overview.colors.cardBorder,
                                }}
                            >
                                <div className="mb-6 flex items-center gap-4">
                                    <img
                                        src="/assets/detail_usecase/jamaica-logo.png"
                                        alt="Jamaica Craft Café logo"
                                        className="h-14 w-14 shrink-0 rounded-full border-[3px] p-1 object-contain"
                                        style={{
                                            borderColor: post.overview.colors.logoBorder,
                                            backgroundColor: post.overview.colors.logoBackground,
                                        }}
                                    />
                                    <div>
                                        <h3
                                            className="text-xl font-extrabold leading-tight sm:text-2xl"
                                            style={{ color: post.overview.colors.heading }}
                                        >
                                            {post.overview.client}
                                        </h3>
                                        <p
                                            className="mt-1 text-sm font-medium"
                                            style={{ color: post.overview.colors.muted }}
                                        >
                                            {post.overview.clientType}
                                        </p>
                                    </div>
                                </div>
                                <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                                    {post.overview.details.map((detail) => (
                                        <div key={detail.label}>
                                            <dt
                                                className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] sm:text-xs"
                                                style={{ color: post.overview.colors.accent }}
                                            >
                                                {detail.label}
                                            </dt>
                                            <dd
                                                className="text-sm font-semibold leading-relaxed"
                                                style={{ color: post.overview.colors.heading }}
                                            >
                                                {detail.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </aside>
                            <h2
                                className="mt-7 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl"
                                style={{ color: post.overview.colors.heading }}
                            >
                                {post.overview.title}
                            </h2>
                            <div className="mt-7 max-w-5xl">
                                {post.overview.paragraphs.map((paragraph, index) => (
                                    <p
                                        key={index}
                                        className="mt-4 text-base leading-relaxed sm:text-lg"
                                        style={{ color: post.overview.colors.muted }}
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </section>
                    )}
                        </section>
                    )}
                    {post.showcaseSection && (
                        <section
                            className="relative -mx-6 mt-10 grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 md:grid-cols-2 md:px-12 md:py-14"
                            style={{
                                backgroundColor: post.showcaseSection.colors.background,
                            }}
                        >
                            <div
                                aria-hidden="true"
                                className="absolute -bottom-36 -left-20 h-72 w-96 rounded-full"
                                style={{
                                    backgroundColor: post.showcaseSection.colors.decoration,
                                }}
                            />
                            <div className="relative z-10 max-w-xl">
                                <p
                                    className="mb-4 text-2xl font-extrabold uppercase tracking-[0.18em]"
                                    style={{ color: post.showcaseSection.colors.eyebrow }}
                                >
                                    {post.showcaseSection.eyebrow}
                                </p>
                                <h2
                                    className="max-w-lg text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                                    style={{ color: post.showcaseSection.colors.heading }}
                                >
                                    {post.showcaseSection.title}
                                </h2>
                                <p
                                    className="mt-5 max-w-lg text-base leading-relaxed sm:text-lg"
                                    style={{ color: post.showcaseSection.colors.description }}
                                >
                                    {post.showcaseSection.description}
                                </p>
                            </div>
                            <div className="relative z-10 flex items-center justify-center">
                                <img
                                    src={post.showcaseSection.image}
                                    alt={post.showcaseSection.title}
                                    className="h-auto max-h-[440px] w-full max-w-[560px] object-contain"
                                />
                            </div>
                        </section>
                    )}
                    {post.ecosystemSection && (
                        <section
                            className="relative -mx-6 overflow-hidden px-6 py-10 sm:px-10 md:px-12 md:py-14"
                            style={{
                                backgroundColor: post.ecosystemSection.colors.background,
                            }}
                        >
                            <p
                                className="mb-3 text-2xl font-extrabold uppercase tracking-[0.18em]"
                                style={{ color: post.ecosystemSection.colors.eyebrow }}
                            >
                                {post.ecosystemSection.eyebrow}
                            </p>
                            <h2
                                className="text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl"
                                style={{ color: post.ecosystemSection.colors.heading }}
                            >
                                {post.ecosystemSection.title}
                            </h2>
                            <p
                                className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
                                style={{ color: post.ecosystemSection.colors.description }}
                            >
                                {post.ecosystemSection.description}
                            </p>
                            <div className="mt-10 overflow-x-auto pb-3">
                                <div className="flex min-w-[980px] items-center justify-between gap-3">
                                    {post.ecosystemSection.stages.map((stage, index) => {
                                        const isFeatured = stage.tone === "featured";
                                        const isSuccess = stage.tone === "success";
                                        const stageBackground = isFeatured
                                            ? post.ecosystemSection.colors.featuredBackground
                                            : isSuccess
                                              ? post.ecosystemSection.colors.successBackground
                                              : post.ecosystemSection.colors.nodeBackground;
                                        const stageForeground = isFeatured
                                            ? post.ecosystemSection.colors.featuredForeground
                                            : isSuccess
                                              ? post.ecosystemSection.colors.successForeground
                                              : post.ecosystemSection.colors.nodeForeground;

                                        return (
                                            <React.Fragment key={stage.title}>
                                                <div
                                                    className="flex h-[88px] w-[150px] shrink-0 flex-col items-center justify-center rounded-2xl px-3 text-center"
                                                    style={{
                                                        backgroundColor: stageBackground,
                                                        color: stageForeground,
                                                    }}
                                                >
                                                    <span className="text-sm font-extrabold leading-tight">
                                                        {stage.title}
                                                    </span>
                                                    {stage.description && (
                                                        <span
                                                            className="mt-1 text-[11px] leading-tight"
                                                            style={{
                                                                opacity: isSuccess ? 0.9 : 0.75,
                                                            }}
                                                        >
                                                            {stage.description}
                                                        </span>
                                                    )}
                                                </div>
                                                {index < post.ecosystemSection.stages.length - 1 && (
                                                    <ArrowRight
                                                        aria-hidden="true"
                                                        className="shrink-0"
                                                        size={22}
                                                        strokeWidth={2.5}
                                                        style={{
                                                            color: post.ecosystemSection.colors.connector,
                                                        }}
                                                    />
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-8">
                                <p
                                    className="text-xs font-medium"
                                    style={{ color: post.ecosystemSection.colors.muted }}
                                >
                                    {post.ecosystemSection.orderStatuses}
                                </p>
                                <div
                                    className="rounded-full border px-8 py-3 text-sm font-bold"
                                    style={{
                                        borderColor: post.ecosystemSection.colors.staffBorder,
                                        color: post.ecosystemSection.colors.staffForeground,
                                    }}
                                >
                                    {post.ecosystemSection.staffPanel}
                                </div>
                                <p
                                    className="text-xs font-medium"
                                    style={{ color: post.ecosystemSection.colors.muted }}
                                >
                                    {post.ecosystemSection.staffDescription}
                                </p>
                            </div>
                        </section>
                    )}
                    {(post.websiteSection || post.mobileAppSection) && (
                        <section
                            className="relative -mx-6 overflow-hidden"
                            style={{
                                backgroundColor: (post.websiteSection || post.mobileAppSection).colors.background,
                            }}
                        >
                    {post.websiteSection && (
                        <div
                            className={`relative grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 md:grid-cols-[0.8fr_1.2fr] md:gap-10 md:px-12 md:py-12 ${
                                post.mobileAppSection ? "!pb-0 md:!pb-0" : ""
                            }`}
                            style={{ backgroundColor: post.websiteSection.colors.background }}
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-60"
                                style={{
                                    backgroundColor: post.websiteSection.colors.decoration,
                                }}
                            />
                            <div className="relative z-10 max-w-xl">
                                <span
                                    className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wide"
                                    style={{
                                        backgroundColor: post.websiteSection.colors.badgeBackground,
                                        color: post.websiteSection.colors.badgeForeground,
                                    }}
                                >
                                    <Monitor size={18} strokeWidth={2.5} />
                                    {post.websiteSection.eyebrow}
                                </span>
                                <h2
                                    className="max-w-lg text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                                    style={{ color: post.websiteSection.colors.heading }}
                                >
                                    {post.websiteSection.title}
                                </h2>
                                <div
                                    aria-hidden="true"
                                    className="mt-4 h-1 w-20 rounded-full"
                                    style={{ backgroundColor: post.websiteSection.colors.accent }}
                                />
                                <p
                                    className="mt-4 max-w-lg text-base leading-relaxed sm:text-lg"
                                    style={{ color: post.websiteSection.colors.description }}
                                >
                                    {post.websiteSection.description}
                                </p>
                                <ul className="mt-6 space-y-3">
                                    {post.websiteSection.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-center gap-3 text-sm font-medium leading-relaxed sm:text-base"
                                            style={{ color: post.websiteSection.colors.feature }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        post.websiteSection.colors.featureMarker,
                                                    color: post.websiteSection.colors.featureMarkerForeground,
                                                }}
                                            >
                                                <Check size={14} strokeWidth={3} />
                                            </span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div
                                className="relative z-10 flex items-center justify-center rounded-2xl border p-2 sm:p-3"
                                style={{
                                    borderColor: post.websiteSection.colors.imageBorder,
                                    backgroundColor: post.websiteSection.colors.imageBackground,
                                    boxShadow: `0 16px 36px ${post.websiteSection.colors.imageShadow}`,
                                }}
                            >
                                <img
                                    src={post.websiteSection.image}
                                    alt={post.websiteSection.title}
                                    className="h-auto max-h-[480px] w-full rounded-xl object-contain"
                                />
                            </div>
                        </div>
                    )}
                    {post.mobileAppSection && (
                        <div
                            className={`relative grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:px-12 md:py-12 ${
                                post.websiteSection ? "!pt-0 md:!pt-0" : ""
                            }`}
                            style={{
                                backgroundColor: post.mobileAppSection.colors.background,
                            }}
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full opacity-60"
                                style={{
                                    backgroundColor: post.mobileAppSection.colors.decoration,
                                }}
                            />
                            <div className="relative z-10 max-w-xl">
                                <span
                                    className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wide"
                                    style={{
                                        backgroundColor: post.mobileAppSection.colors.badgeBackground,
                                        color: post.mobileAppSection.colors.badgeForeground,
                                    }}
                                >
                                    <Smartphone size={18} strokeWidth={2.5} />
                                    {post.mobileAppSection.eyebrow}
                                </span>
                                <h2
                                    className="max-w-lg text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                                    style={{ color: post.mobileAppSection.colors.heading }}
                                >
                                    {post.mobileAppSection.title}
                                </h2>
                                <div
                                    aria-hidden="true"
                                    className="mt-4 h-1 w-20 rounded-full"
                                    style={{ backgroundColor: post.mobileAppSection.colors.accent }}
                                />
                                <p
                                    className="mt-4 max-w-lg text-base leading-relaxed sm:text-lg"
                                    style={{ color: post.mobileAppSection.colors.description }}
                                >
                                    {post.mobileAppSection.description}
                                </p>
                                <ul className="mt-6 flex flex-wrap gap-2">
                                    {post.mobileAppSection.features.map((feature, index) => {
                                        const FeatureIcon = [
                                            KeyRound,
                                            MapPin,
                                            ShoppingCart,
                                            PackageCheck,
                                        ][index % 4];

                                        return (
                                            <li
                                                key={feature}
                                                className="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold sm:px-4 sm:text-sm"
                                                style={{
                                                    backgroundColor:
                                                        post.mobileAppSection.colors.featureBackground,
                                                    borderColor:
                                                        post.mobileAppSection.colors.featureBorder,
                                                    color: post.mobileAppSection.colors.feature,
                                                }}
                                            >
                                                <FeatureIcon size={16} strokeWidth={2.2} />
                                                {feature}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                            <div className="relative z-10 flex items-center justify-center">
                                <img
                                    src={post.mobileAppSection.image}
                                    alt={post.mobileAppSection.title}
                                    className="h-auto max-h-[500px] w-full max-w-[640px] object-contain"
                                    style={{
                                        filter: `drop-shadow(0 18px 18px ${post.mobileAppSection.colors.imageShadow})`,
                                    }}
                                />
                            </div>
                        </div>
                    )}
                        </section>
                    )}
                    {post.adminDashboardSection && (
                        <section
                            className="relative -mx-6 grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 md:grid-cols-[0.65fr_1.35fr] md:px-12 md:py-14"
                            style={{
                                backgroundColor: post.adminDashboardSection.colors.background,
                            }}
                        >
                            <div className="relative z-10 max-w-xl">
                                <p
                                    className="mb-4 text-2xl font-extrabold uppercase tracking-[0.18em]"
                                    style={{ color: post.adminDashboardSection.colors.eyebrow }}
                                >
                                    {post.adminDashboardSection.eyebrow}
                                </p>
                                <h2
                                    className="max-w-lg text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                                    style={{ color: post.adminDashboardSection.colors.heading }}
                                >
                                    {post.adminDashboardSection.title}
                                </h2>
                                <p
                                    className="mt-5 max-w-lg text-base leading-relaxed sm:text-lg"
                                    style={{ color: post.adminDashboardSection.colors.description }}
                                >
                                    {post.adminDashboardSection.description}
                                </p>
                                <ul className="mt-6 space-y-3">
                                    {post.adminDashboardSection.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-3 text-sm font-medium leading-relaxed sm:text-base"
                                            style={{ color: post.adminDashboardSection.colors.feature }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="mt-2 h-2 w-2 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        post.adminDashboardSection.colors.featureMarker,
                                                }}
                                            />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="relative z-10 flex items-center justify-center">
                                <img
                                    src={post.adminDashboardSection.image}
                                    alt="Jamaica Café admin dashboard overview"
                                    className="h-auto max-h-[480px] w-full rounded-xl object-contain"
                                />
                            </div>
                        </section>
                    )}
                    {post.adminPanelSection && (
                        <section
                            className="relative -mx-6 grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 md:grid-cols-[1.2fr_0.8fr] md:px-12 md:py-14"
                            style={{
                                backgroundColor: post.adminPanelSection.colors.background,
                            }}
                        >
                            <div className="relative z-10 flex items-center justify-center">
                                <img
                                    src={post.adminPanelSection.image}
                                    alt={post.adminPanelSection.title}
                                    className="h-auto max-h-[480px] w-full rounded-xl object-contain"
                                />
                            </div>
                            <div className="relative z-10 max-w-xl">
                                <p
                                    className="mb-4 text-2xl font-extrabold uppercase tracking-[0.18em]"
                                    style={{ color: post.adminPanelSection.colors.eyebrow }}
                                >
                                    {post.adminPanelSection.eyebrow}
                                </p>
                                <h2
                                    className="max-w-lg text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                                    style={{ color: post.adminPanelSection.colors.heading }}
                                >
                                    {post.adminPanelSection.title}
                                </h2>
                                <p
                                    className="mt-5 max-w-lg text-base leading-relaxed sm:text-lg"
                                    style={{ color: post.adminPanelSection.colors.description }}
                                >
                                    {post.adminPanelSection.description}
                                </p>
                                <ul className="mt-6 space-y-3">
                                    {post.adminPanelSection.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-3 text-sm font-medium leading-relaxed sm:text-base"
                                            style={{ color: post.adminPanelSection.colors.feature }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="mt-2 h-2 w-2 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        post.adminPanelSection.colors.featureMarker,
                                                }}
                                            />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                    )}
                    {post.content && post.content.map((block, index) => renderContentBlock(block, index))}
                </div>
            </section>
            <RelatedPost currentCategories={post.category} currentSlug={post.slug} />
            <Footer />
        </div>
    );
};

export default UseCaseSingle;
