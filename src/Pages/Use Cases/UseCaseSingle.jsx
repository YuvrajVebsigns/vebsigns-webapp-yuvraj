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
import { ArrowRight, Bean, Coffee, Gem, Star, Target } from "lucide-react";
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
    const renderContentBlock = (block, index) => {
        const isChallengeHeading =
            post.challengeSection &&
            block.type === "heading" &&
            block.content.includes("Challenges & Objectives");
        const isChallengeList =
            post.challengeSection &&
            block.type === "list" &&
            post.content[index - 1]?.content.includes("Challenges & Objectives");

        if (isChallengeList) return null;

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
                                            className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em]"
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
                                            className="h-auto max-h-[360px] w-full object-contain"
                                        />
                                    </div>
                                </div>
                            )}
                    {post.overview && (
                        <section className={`relative ${post.contentHero ? "mt-10 pt-10" : "py-2"}`}>
                            <div className="mb-8">
                                <p
                                    className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em]"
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
                                    <div
                                        aria-hidden="true"
                                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] text-base font-black"
                                        style={{
                                            borderColor: post.overview.colors.logoBorder,
                                            backgroundColor: post.overview.colors.logoBackground,
                                            color: post.overview.colors.logoForeground,
                                        }}
                                    >
                                        JC
                                    </div>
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
                                    className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em]"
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
                            className="relative -mx-6 mt-10 overflow-hidden px-6 py-10 sm:px-10 md:px-12 md:py-14"
                            style={{
                                backgroundColor: post.ecosystemSection.colors.background,
                            }}
                        >
                            <p
                                className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em]"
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
                    {post.websiteSection && (
                        <section
                            className="relative -mx-6 mt-10 grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 md:grid-cols-[0.8fr_1.2fr] md:px-12 md:py-14"
                            style={{
                                backgroundColor: post.websiteSection.colors.background,
                            }}
                        >
                            <div className="relative z-10 max-w-xl">
                                <p
                                    className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em]"
                                    style={{ color: post.websiteSection.colors.eyebrow }}
                                >
                                    {post.websiteSection.eyebrow}
                                </p>
                                <h2
                                    className="max-w-lg text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                                    style={{ color: post.websiteSection.colors.heading }}
                                >
                                    {post.websiteSection.title}
                                </h2>
                                <p
                                    className="mt-5 max-w-lg text-base leading-relaxed sm:text-lg"
                                    style={{ color: post.websiteSection.colors.description }}
                                >
                                    {post.websiteSection.description}
                                </p>
                                <ul className="mt-6 space-y-3">
                                    {post.websiteSection.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-3 text-sm font-medium leading-relaxed sm:text-base"
                                            style={{ color: post.websiteSection.colors.feature }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="mt-2 h-2 w-2 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        post.websiteSection.colors.featureMarker,
                                                }}
                                            />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="relative z-10 flex items-center justify-center">
                                <img
                                    src={post.websiteSection.image}
                                    alt={post.websiteSection.title}
                                    className="h-auto max-h-[480px] w-full rounded-xl object-contain"
                                />
                            </div>
                        </section>
                    )}
                    {post.mobileAppSection && (
                        <section
                            className="relative -mx-6 mt-10 grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 md:grid-cols-[0.9fr_1.1fr] md:px-12 md:py-14"
                            style={{
                                backgroundColor: post.mobileAppSection.colors.background,
                            }}
                        >
                            <div className="relative z-10 max-w-xl">
                                <p
                                    className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em]"
                                    style={{ color: post.mobileAppSection.colors.eyebrow }}
                                >
                                    {post.mobileAppSection.eyebrow}
                                </p>
                                <h2
                                    className="max-w-lg text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
                                    style={{ color: post.mobileAppSection.colors.heading }}
                                >
                                    {post.mobileAppSection.title}
                                </h2>
                                <p
                                    className="mt-5 max-w-lg text-base leading-relaxed sm:text-lg"
                                    style={{ color: post.mobileAppSection.colors.description }}
                                >
                                    {post.mobileAppSection.description}
                                </p>
                                <ul className="mt-6 flex flex-wrap gap-2">
                                    {post.mobileAppSection.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="rounded-full border px-4 py-2 text-sm font-bold"
                                            style={{
                                                backgroundColor:
                                                    post.mobileAppSection.colors.featureBackground,
                                                borderColor:
                                                    post.mobileAppSection.colors.featureBorder,
                                                color: post.mobileAppSection.colors.feature,
                                            }}
                                        >
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="relative z-10 flex items-center justify-center">
                                <img
                                    src={post.mobileAppSection.image}
                                    alt={post.mobileAppSection.title}
                                    className="h-auto max-h-[460px] w-full max-w-[600px] object-contain"
                                />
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
