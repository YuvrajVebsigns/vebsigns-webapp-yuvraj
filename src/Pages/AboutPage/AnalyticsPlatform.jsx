import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Counter from "../../Components/Counter";
import { Link } from "react-router-dom";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const analyticsData = [
    {
        title: "Ayurythm - Health & Wellness",
        path: "https://www.ayurythm.com/",
        description:
            "A holistic health app blending Ayurveda, yoga, and modern technology to deliver personalized wellness, diet, and lifestyle guidance.",
        stats: [
            { label: "Downloads", value: "800K+", description: "App downloads across Android & iOS" },
            { label: "Remedies", value: "1800+", description: "Ayurvedic home remedies available" },
        ],
        cta: {
            text: "Discover your personalized Ayurvedic wellness plan — visit ayurythm.com or download the app today.",
        },
        image: { src: "/assets/Client/ayurythm.png", alt: "Ayurythm App", width: 650 },
    },
    {
        title: "IIFL Finance – Diversified Financial Services",
        path: "https://www.iifl.com/finance/",
        description:
            "Leading NBFC in India providing home, gold, business & micro-finance through extensive branch & digital network.",
        stats: [
            { label: "AUM", value: "78,341 Cr", description: "Assets under management (as on Mar 31, 2025)" },
            { label: "Branches", value: "2,600+", description: "Branches across 500+ cities in India" },
        ],
        cta: {
            text: "Explore IIFL's financial solutions — visit iifl.com/finance for loans, investments & more.",
        },
        image: { src: "/assets/Client/IIFL.png", alt: "IIFL Finance", width: 650 },
    },
    {
        title: "Cheesiano – Delicious Food Delivered Fast",
        path: "https://www.cheesiano.com",
        description:
            "Seamless food delivery platform offering a wide range of cuisines from local restaurants with real-time tracking and easy ordering.",
        stats: [
            { label: "Active Restaurants", value: "500+", description: "Partnered local restaurants across multiple cities" },
            { label: "Orders Served", value: "120K+", description: "Meals delivered with speed and reliability" },
        ],
        cta: {
            text: "Order your favorite meals now — visit cheesiano.com for fast, delicious food delivered to your door.",
        },
        image: { src: "/assets/Client/Pizza.png", alt: "Cheesiano Food Delivery", width: 650 },
    },
    {
        title: "SWAAS – Seamless Online Shopping Experience",
        path: "https://www.swaas.in",
        description:
            "E-commerce platform offering a wide range of products across categories with user-friendly navigation, secure payments, and fast delivery.",
        stats: [
            { label: "Products Available", value: "50K+", description: "Variety of items across multiple categories" },
            { label: "Cities Served", value: "200+", description: "Fast delivery across numerous locations in India" },
        ],
        cta: {
            text: "Shop now and enjoy hassle-free online shopping — visit swaas.com for great deals and convenience.",
        },
        image: { src: "/assets/Client/SWAAS.png", alt: "SWAAS Online Shopping", width: 650 },
    },
    {
        title: "Thanatkorn – E-Order Platform for Retailers & Manufacturers",
        path: "https://www.thanatkorn.com",
        description:
            "Thailand-based E-Order platform allowing users to manufacture products, sell to distributors, purchase from manufacturers, and manage stock efficiently.",
        stats: [
            { label: "Active Users", value: "15K+", description: "Retailers, distributors, and manufacturers using the platform" },
            { label: "Products Managed", value: "10K+", description: "Track and manage stock across multiple categories and suppliers" },
        ],
        cta: {
            text: "Start managing your products and stock seamlessly — visit thanatkorn.com for more details.",
        },
        image: { src: "/assets/Client/thanatkorn.png", alt: "Thanatkorn E-Order Platform", width: 650 },
    },
    {
        title: "CricMaths – Where Cricket Meets Maths",
        path: "https://www.cricmaths.com",
        description:
            "Platform connecting children’s love for cricket with engaging maths education, creating a fun and educational community in India and beyond.",
        stats: [
            { label: "Active Students", value: "25K+", description: "Children learning maths through cricket-based challenges" },
            { label: "Interactive Modules", value: "100+", description: "Engaging cricket-themed maths lessons and activities" },
        ],
        cta: {
            text: "Join the fun and make maths exciting — visit cricmaths.com to explore games and learning modules.",
        },
        image: { src: "/assets/Client/CricMaths.png", alt: "CricMaths Educational Platform", width: 650 },
    },
    {
        title: "Jamaica Craft Café – Passion for Coffee",
        path: "https://thejamaicacraft.com/",
        description:
            "Coffee café founded by Mr. Thanat Thanaboriboon, offering expertly crafted coffee to energize your mornings and create a warm, inviting experience.",
        stats: [
            { label: "Signature Coffees", value: "50+", description: "Variety of specialty coffee blends and beverages" },
            { label: "Locations", value: "3+", description: "Cafés across key areas in Jamaica providing a vibrant coffee experience" },
        ],
        cta: {
            text: "Start your day with the perfect cup — visit jamaicacraftcafe.com to explore our menu and locations.",
        },
        image: { src: "/assets/Client/Jamaica-coffie.png", alt: "Jamaica Craft Café", width: 650 },
    },
    {
        title: "India Craft Café – Mobile App",
        // path: "https://www.indiacraftcafe.com/app",
        description:
            "Mobile app for India Craft Café, offering easy access to café services, ordering, and a vibrant coffee experience anytime, anywhere across India.",
        stats: [
            { label: "Menu Items", value: "50+", description: "Variety of specialty coffee blends and beverages available via the app" },
            { label: "Cities Covered", value: "15+", description: "Available in multiple cities across India" }
        ],
        cta: {
            text: "Order your favorite coffee and explore café services — download the India Craft Café app today.",
        },
        image: { src: "/assets/Client/JamaicaApp.png", alt: "India Craft Café Mobile App", width: 650 },
    },
    {
        title: "Jamaica Craft Café – POS System Thailand",
        path: "https://thejamaicacraft.com/",
        description:
            "Point-of-Sale system for Jamaica Craft Café in Thailand, designed to streamline café operations, manage orders, and enhance customer experience efficiently.",
        stats: [
            { label: "Cafés Using POS", value: "3+", description: "Jamaica Craft Café locations in Thailand leveraging the system" },
            { label: "Transactions Managed", value: "50K+/month", description: "Efficient order processing and sales tracking via POS" },
        ],
        cta: {
            text: "Optimize your café operations with Jamaica POS — visit jamaicacraftcafe.com/pos to learn more.",
        },
        image: { src: "/assets/HomePage/Jamaica.svg", alt: "Jamaica Craft Café POS System", width: 650 },
    },
    {
        title: "Junkky – Smart Waste Collection",
        path: "https://www.junkky.com",
        description:
            "Pune-based startup providing efficient waste collection services for homes, businesses, and communities, promoting cleanliness and sustainability.",
        stats: [
            { label: "Cities Covered", value: "1", description: "Currently operating in Pune" },
            { label: "Waste Collected", value: "500+", description: "Tons of waste processed monthly" },
        ],

        cta: {
            text: "Schedule a pickup and contribute to a cleaner city — visit junkky.com to book waste collection services.",
        },
        image: { src: "/assets/Client/junkky1.png", alt: "Junkky Waste Collection", width: 650 },
    },
    {
        title: "ONGC – Smart Monitoring App",
        // path: "https://www.ongcsmartapp.com",
        description:
            "IoT-based monitoring app providing real-time data on well performance, intuitive charts, and comprehensive oversight for efficient operations management.",
        stats: [
            { label: "Wells Monitored", value: "500+", description: "Real-time monitoring of multiple wells across regions" },
            { label: "Data Points Collected", value: "1M+/day", description: "Extensive IoT sensor data for accurate decision-making" },
        ],
        cta: {
            text: "Optimize well operations with real-time insights — visit ongcsmartapp.com to learn more.",
        },
        image: { src: "/assets/Client/ONGC - (RTMS-Well Monitoring) (Rajamundri).png", alt: "ONGC Smart Monitoring App", width: 650 },
    },
    {
        title: "The Actor's Truth – Acting Workshops & Training",
        path: "https://www.theactorstruth.com",
        description:
            "Founded by Saurabh Sachdeva in 2017, The Actor's Truth offers workshops and training programs to help actors overcome performance challenges and enhance their craft.",
        stats: [
            { label: "Workshops Conducted", value: "200+", description: "Hands-on acting workshops led by industry experts" },
            { label: "Students Trained", value: "5,000+", description: "Aspiring actors nurtured with practical and sensitive training" },
        ],
        cta: {
            text: "Enhance your acting skills and join workshops — visit theactorstruth.com to enroll.",
        },
        image: { src: "/assets/Client/TAT.png", alt: "The Actor's Truth Acting Academy", width: 650 },
    },
    {
        title: "Haigreve E-Order – Retailer & Manufacturer Platform",
        path: "https://www.haigreve.com",
        description:
            "Thailand-based app enabling users to act as retailers, distributors, and manufacturers. Manage stock, manufacture products, and streamline buying and selling across the supply chain.",
        stats: [
            { label: "User Types", value: "3", description: "Retailer • Distributor • Manufacturer" },
            { label: "Products Managed", value: "10K+", description: "Inventory across suppliers" },
        ],

        cta: {
            text: "Manage your products and stock seamlessly — visit haigreve.com to get started.",
        },
        image: { src: "/assets/Client/haigreve.png", alt: "Haigreve E-Order App", width: 650 },
    },
    {
        title: "Good Good Piggy – Digital Piggy Bank for Kids",
        path: "https://www.goodgoodpiggy.com",
        description:
            "A fintech app designed to teach children aged 4+ about money management, savings, and financial responsibility through interactive tools and parent-controlled features.",
        stats: [
            { label: "Downloads", value: "5,000+", description: "Available on Google Play Store" },
            { label: "Age Rating", value: "4+", description: "Designed for children aged 4 and above" },
        ],
        cta: {
            text: "Empower your child with financial literacy — download the Good Good Piggy app today.",
        },
        image: { src: "/assets/HomePage/Goodpiggy.svg", alt: "Good Good Piggy App", width: 650 },
    },
    {
        title: "Jaguar Plumbing – Reliable Plumbing Solutions",
        path: "https://www.jaquar.com/en",
        description:
            "Professional plumbing services offering installation, repair, and maintenance for residential and commercial clients, ensuring fast, reliable, and efficient solutions.",
        stats: [
            { label: "Years in Service", value: "10+", description: "Trusted plumbing services with a decade of experience" },
            { label: "Projects Completed", value: "5,000+", description: "Residential and commercial plumbing projects successfully handled" },
        ],
        cta: {
            text: "Book expert plumbing services today — visit jaguarplumbing.com to schedule an appointment.",
        },
        image: { src: "/assets/Client/jaquar.png", alt: "Jaguar Plumbing Services", width: 650 },
    },
    {
        title: "Best Loans",
        path: "https://bestloans.co.in/",
        description:
            "An Indian digital lending platform offering home loans and personal financing, focused on simplified processes and competitive interest rates.",
        stats: [
            {
                label: "Customers Served",
                value: "50K+",
                description: "Individuals assisted in securing loans"
            },
            {
                label: "Loan Disbursed",
                value: "500 Cr+",
                description: "Total value of loans facilitated"
            },
        ],
        cta: {
            text: "Compare and apply online – visit bestloans.co.in to find your ideal loan offer.",
        },
        image: { src: "/assets/Client/bestloan.png", alt: "Best Loans Logo", width: 650 }
    },
    {
        title: "SMC (SMC India / SMC Global)",
        path: "https://www.smcindiaonline.com/",
        description:
            "A leading Indian financial services group offering broking, wealth management, financing, and gold & silver coin services under its brand.",
        stats: [
            {
                label: "Branches",
                value: "143+",
                description: "Operational branches across India"
            },
            {
                label: "Cities Covered",
                value: "452+",
                description: "Extensive presence across Indian cities"
            },
        ],
        cta: {
            text: "Explore SMC’s financial services and gold coin offerings — visit smcindiaonline.com.",
        },
        image: {
            src: "/assets/Client/smc.png",
            alt: "SMC India / SMC Gold Coins",
            width: 650
        }
    },
    {
        title: "Loan Sarovar",
        path: "https://loansarovar.com/",
        description:
            "Financial services platform offering personal, business, and home loans, along with tailored financial advisory solutions for individuals and businesses.",
        stats: [
            {
                label: "Loan Services",
                value: "4+",
                description: "Personal, business, home, and other loan options available"
            },
            {
                label: "Customer Support",
                value: "24/7",
                description: "Dedicated assistance for loan queries and processing"
            },
        ],
        cta: {
            text: "Explore Loan Sarovar’s loan solutions and financial services — visit loansarovar.com.",
        },
        image: {
            src: "/assets/Client/loansarovar.png",
            alt: "Loan Sarovar Financial Services",
            width: 650
        }
    },
    {
        title: "Groupify AI",
        path: "https://groupify.ai/",
        description:
            "AI discovery platform helping users explore, compare, and learn AI tools and courses across productivity, content creation, and automation categories.",
        stats: [
            {
                label: "AI Tools Listed",
                value: "10,000+",
                description: "Extensive directory of AI tools across multiple categories"
            },
            {
                label: "Active Users",
                value: "300+",
                description: "Growing community discovering AI tools and courses"
            },
        ],
        cta: {
            text: "Explore top AI tools, courses, and comparisons — visit groupify.ai.",
        },
        image: {
            src: "/assets/Client/groupify.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "CORE Media – Building Connections in a Digital World",
        path: "https://vebsigns.com/about",
        description:
            "A dynamic media and marketing platform delivering innovative digital solutions, strategic brand experiences, and impactful campaigns across diverse industries.",
        stats: [
            {
                label: "Industry Reach",
                value: "600+",
                description: "Years of innovation across ICT and marketing"
            },
            {
                label: "Digital Platforms",
                value: "11+",
                description: "Websites and digital experiences built for diverse business needs"
            },
        ],
        cta: {
            text: "Recognized for innovation, creativity, and excellence in delivering impactful digital solutions for leading businesses",
        },
        image: {
            src: "/assets/Client/Coremedia.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "Remtron – Delivering Smarter Industrial Solutions Across Australia",
        path: "https://www.remtron.com.au/",
        description:
            "Australian industrial solutions provider delivering automation, instrumentation, compressed air, energy solutions and machinery to improve efficiency, reduce waste and support diverse industries."
,
        stats: [
            {
                label: "Product Categories",
                value: "5+",
                description: "Australian automation, energy and machinery solutions"
            },
            {
                label: "Australian Locations",
                value: "6+",
                description: "Branches providing fast delivery and technical support"
            },
        ],
        cta: {
            text: "Discover smarter industrial solutions with Remtron — visit remtron.com.au",
        },
        image: {
            src: "/assets/Client/remtrone.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650,
        }
    },
    {
        title: "Kalash Gallery – Preserving Arabian Elegance Through Craftsmanship",
        path: "https://kalash.gallery/",
        description:
            "UAE-based luxury men’s fashion platform offering traditional Arab clothing and accessories, blending heritage craftsmanship, premium materials, and contemporary e-commerce.",
        stats: [
            {
                label: "Fashion Categories",
                value: "10+",
                description: "Traditional Bisht, Kandora, Ghutra, Shemagh and accessories"
            },
            {
                label: "Years of Heritage",
                value: "40+",
                description: "Experience in Arab traditional clothing and accessories "
            },
        ],
        cta: {
            text: "Discover timeless Arabian elegance with Kalash Gallery — explore authentic traditional fashion crafted with heritage and style.",
        },
        image: {
            src: "/assets/Client/kalash.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "Profile IT- Empowering Every Student’s Journey",
        path: "https://vebsigns.com/about",
        description:
            "Digital student portfolio platform that organizes and verifies academic, sports, arts, projects, certificates, and achievements into one comprehensive profile.",
        stats: [
            {
                label: "Growth Tracking Areas",
                value: "200+",
                description: "Academic and personal development for students"
            },
            {
                label: "Core Platform Users",
                value: "3+",
                description: "Students, parents and schools connected through one platform"
            },
        ],
        cta: {
            text: "Start building a profile beyond academics — discover Profile IT and track every achievement in one place.",
        },
        image: {
            src: "/assets/Client/profile it vebsigns.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "Shae Canada – Transforming Beauty Through AI & Personalization",
        path: "https://shaecanada.ca/",
        description:
            "Digital beauty platform offering personalized skincare and haircare solutions while helping beauty brands connect with customers through smarter, tailored, and effective opportunities.",
        stats: [
            {
                label: "Beauty Focus Areas",
                value: "2+",
                description: "Personalized beauty care for skin and hair needs"
            },
            {
                label: "Beauty Business Growth",
                value: "360°",
                description: "Digital solutions helping beauty businesses grow and connect"
            },
        ],
        cta: {
            text: "Discover smarter beauty with Shae — where AI meets personalized skin & hair care.",
        },
        image: {
            src: "/assets/Client/shae.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
       {
        title: "Airborne Private Jet – Fly Beyond the Ordinary",
        path: "https://airborneprivatejet.com/",
        description:
            "Premium aviation platform providing private jet, charter, air ambulance, and helicopter services with safe, comfortable, convenient, and seamless travel solutions worldwide.",
        stats: [
            {
                label: "Global Destinations",
                value: "2,000+",
                description: "Global destinations via private jets and air ambulances"
            },
            {
                label: "Aviation Services",
                value: "5+",
                description: "Private jets, air ambulances, charters and helicopter services"
            },
        ],
        cta: {
            text: "Fly beyond the ordinary — visit airborneprivatejet.com to explore premium private aviation worldwide.",
        },
        image: {
            src: "/assets/Client/airbrone.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
       {
        title: "World Deal Traders(WDT) – Connecting FMCG Markets Worldwide",
        path: "https://v2-client.worlddealtraders.com/",
        description:
            "World Deal Traders is an international FMCG procurement, distribution and trading company connecting brands, manufacturers, wholesalers and retailers across global markets.",
        stats: [
            {
                label: "Global Market Reach",
                value: "12+",
                description: "International trade and distribution networks"
            },
            {
                label: "Retail Network",
                value: "10,000+",
                description: "Retailers reached through global distribution partnerships"
            },
        ],
        cta: {
            text: "Discover global FMCG opportunities — visit worlddealtraders.com to explore worldwide sourcing, trading and distribution.",
        },
        image: {
            src: "/assets/Client/WDt.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    // {
    //     title: "Thanatkorn International – Innovating for Safer Everyday Living",
    //     path: "https://www.thanatkorn.com/",
    //     description:
    //         "Thanatkorn International is a Thai consumer-products company focused on developing innovative, quality and effective household solutions, led by its Ranger brand of mosquito and insect-control products designed with consumer needs, safety and environmental considerations in mind. ",
    //     stats: [
    //         {
    //             label: "Product Innovations",
    //             value: "10+",
    //             description: "Mosquito control with coils, repellents, sprays and traps"
    //         },
    //         {
    //             label: "Market Presence",
    //             value: "3+",
    //             description: "Products distributed across Cambodia, Thailand and Vietnam"
    //         },
    //     ],
    //     cta: {
    //         text: "Discover smarter everyday protection — visit thanatkorn.com to explore innovative mosquito and insect-control solutions.",
    //     },
    //     image: {
    //         src: "/assets/HomePage/core.png",
    //         alt: "Groupify AI Tools Directory Platform",
    //         width: 600, height: 250
    //     }
    // },
    {
        title: "Abeonaz Travels – Creating Journeys Worth Remembering",
        path: "https://abeonaz.com/",
        description:
            "A travel company dedicated to creating memorable journeys through affordable premium packages, tailor-made itineraries and expert travel guidance — combining quality accommodations, reliable",
        stats: [
            {
                label: "Travel Experiences",
                value: "10+",
                description: "Custom travel experiences for diverse destinations and budgets"
            },
            {
                label: "Travel Support",
                value: "24/7",
                description: "Expert assistance, seamless booking and journey support"
            },
        ],
        cta: {
            text: "Explore new destinations and plan your perfect trip with Abeonaz.",
        },
        image: {
            src: "/assets/Client/abeonaz travels.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "Hoonartek – Transforming Data, Digital & AI",
        path: "https://hoonartek.com/",
        description:
            "Global data, digital and AI company helping enterprises turn complex data into smarter decisions through analytics, governance and technology.",
        stats: [
            {
                label: "Enterprise Go-Lives",
                value: "250+",
                description: "Enterprise solutions across data, analytics and decision systems"
            },
            {
                label: "Global Presence",
                value: "3+",
                description: "Markets across India, the US, UK and Europe"
            },
        ],
        cta: {
            text: "Transform data into smarter decisions — visit hoonartek.com to explore digital, data and AI solutions.",
        },
        image: {
            src: "/assets/Client/hoonartek.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "Cochin Shipyard – Powering India’s Maritime Excellence",
        path: "https://cochinshipyard.in/",
        description:
            "Leading Indian shipbuilding and repair company delivering advanced vessels, offshore solutions and maritime services through world-class engineering and technology.",
        stats: [
            {
                label: "Shipbuilding Capacity",
                label1: "DWT",
                value: "110K ",
                description: "A comprehensive variety of items covering multiple categories"
            },
            {
                label: "Ship Repair Capacity",
                label1: "DWT",
                value: "125K ",
                description: "Repair, upgrade and maintenance solutions for diverse vessels"
            },
        ],
        cta: {
            text: "Explore India’s maritime excellence — visit cochinshipyard.in to discover advanced shipbuilding and ship-repair capabilities.",
        },
        image: {
            src: "/assets/Client/cochin shipyard.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "Indian Railways – Intelligent Field Services (IFDs)",
        path: "https://vebsigns.com/about",
        description:
            "Intelligent field-service solution for Indian Railways enabling real-time monitoring, asset management, and streamlined maintenance for improved efficiency, safety, and reliability.",
        stats: [
            {
                label: "Field Operations",
                value: "24/7",
                description: "Digital monitoring and field service for faster maintenance"
            },
            {
                label: "Railway Infrastructure",
                value: "360°",
                description: "Connected asset and maintenance management for railways"
            },
        ],
        cta: {
            text: "Discover smarter railway operations — explore intelligent field services for connected monitoring and maintenance.",
        },
        image: {
            src: "/assets/Client/IDF.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "Mormugao Port Authority – Connecting India Through Maritime Excellence",
        path: "https://vebsigns.com/about",
        description:
            "Mormugao Port Authority, a major government port in Goa since 1885, enables maritime trade, port operations, infrastructure, and stakeholder services through a digital platform.",
        stats: [
            {
                label: "Years of Service",
                value: "140+",
                description: "Serving the nation through maritime operations and port development."
            },
            {
                label: "Digital Services",
                value: "15+",
                description: "Port operations, tenders, licenses, projects, RTI, and citizen services."
            },
        ],
        cta: {
            text: "Explore connected maritime services — discover digital solutions supporting efficient port operations and trade.",
        },
        image: {
            src: "/assets/Client/mormugao port.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "ILink Talent Solutions – Empowering Businesses Through Talent & Technology",
        path: "https://www.ilinktalent.org/",
        description:
            "ilink Talent Solutions is a Chennai-based HR tech and consulting firm helping businesses attract, manage, and retain talent through AI-driven solutions, market intelligence, and strategic HR consulting.",
        stats: [
            {
                label: "Years of Service",
                value: "140+",
                description: "Talent, technology & transformation for future-ready strategies."
            },
            {
                label: "Digital Services",
                value: "15+",
                description: "Talent acquisition, HR, technology & workforce transformation."
            },
        ],
        cta: {
            text: "Discover smarter talent solutions — explore technology-driven HR strategies built for the future of work.",
        },
        image: {
            src: "/assets/Client/ilink.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "ONGC – CBM-RTMS | Real-Time Monitoring System",
        path: "https://vebsigns.com/about",
        description:
            "Enabling smarter CBM operations through real-time industrial monitoring — helping ONGC improve asset visibility, detect issues faster and maintain reliable production operations.",
        stats: [
            {
                label: "Real-Time Monitoring",
                value: "24/7",
                description: "Monitor wells, equipment and operational conditions"
            },
            {
                label: "Industrial IoT",
                value: "360°",
                description: "Connected monitoring and insights for efficient field operations"
            },
        ],
        cta: {
            text: "Discover smarter CBM operations — explore real-time monitoring powered by Industrial IoT.",
        },
        image: {
            src: "/assets/Client/ongc.png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    },
    {
        title: "ONGC – RTMS Cambay | Real-Time Oilfield Monitoring",
        path: "https://vebsigns.com/about/",
        description:
            "Real-time monitoring application for ONGC Cambay wells, providing detailed machine health, operational data, fault detection, equipment trip alerts, and performance visibility.",
        stats: [
            {
                label: "Machine Monitoring",
                value: "24/7",
                description: "Monitor equipment health, status and faults across Cambay"
            },
            {
                label: "Operational Insights",
                value: "360°",
                description: "Centralized monitoring of trips and machine performance"
            },
        ],
        cta: {
            text: "Discover smarter oilfield monitoring — explore RTMS Cambay for real-time equipment insights and operational visibility.",
        },
        image: {
            src: "/assets/Client/ONGC - (RTMS Cambay).png",
            alt: "Groupify AI Tools Directory Platform",
            width: 650
        }
    }
    // ,
    // {
    //     title: "ONGC – RTMS Well Monitoring | Rajahmundry",
    //     path: "https://www.thanatkorn.com/",
    //     description:
    //         "RTMS Well Monitoring, developed by iOTAS Solutions, is an IoT-based application for ONGC’s Rajahmundry Asset, enabling real-time visualization and monitoring of well performance, operational parameters and asset health.",
    //     stats: [
    //         {
    //             label: "Well Monitoring",
    //             value: "24/7",
    //             description: "Live visibility into critical well and operational parameters"
    //         },
    //         {
    //             label: "Smart Insights",
    //             value: "24/7",
    //             description: "Centralized monitoring of trips and machine performance"
    //         },
    //     ],
    //     cta: {
    //         text: "Discover smarter oilfield monitoring — explore RTMS Cambay for real-time equipment insights and operational visibility.",
    //     },
    //     image: {
    //         src: "/assets/Client/img1sd.png",
    //         alt: "Groupify AI Tools Directory Platform",
      
    //     }
    // }
];

const AnalyticsSlider = () => {
    return (
        <section className="py-20 bg-gradient-to-r from-[#122D4D] via-[#15042E] via-[#241032] to-[#15042E]">
            {/* Horizontal Container */}
            <div className="max-w-7xl bg-[#110326] mx-auto px-4 sm:px-6  py-4 sm:py-6 rounded-2xl">
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 2000, disableOnInteraction: false }}
                >
                    {analyticsData.map((data, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
                                {/* Left Content */}
                                <div className="text-white text-center md:text-left">
                                    <motion.h2
                                        key={idx + '-title'}
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate="visible"
                                        className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-snug"
                                    >
                                        {data.title}
                                    </motion.h2>

                                    <motion.p
                                        key={idx + '-desc'}
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate="visible"
                                        transition={{ delay: 0.2 }}
                                        className="text-gray-300 mb-8 max-w-md mx-auto md:mx-0 text-sm sm:text-base"
                                    >
                                        {data.description}
                                    </motion.p>

                                    {/* Stats */}
                                    <div className="flex flex-col sm:flex-row sm:space-x-10 md:space-x-16 mb-8 sm:mb-10 items-center md:items-start">
                                        {data.stats.map((stat, index) => (
                                            <motion.div
                                                key={index}
                                                variants={fadeUp}
                                                initial="hidden"
                                                animate="visible"
                                                transition={{ delay: 0.3 + index * 0.2 }}
                                                className="mb-6 sm:mb-0 text-center sm:text-left"
                                            >
                                                <p className="text-white text-sm sm:text-base">
                                                    {stat.label}
                                                </p>
                                                <h3 className="text-5xl sm:text-6xl md:text-6xl font-normal text-blue-500 mt-2 flex items-center gap-2 whitespace-nowrap">
                                                    <Counter value={stat.value} />
                                                    <span>{stat.label1}</span>
                                                </h3>
                                                
                                                <p className="text-gray-400 font-semibold text-xs sm:text-sm md:text-base mt-1">
                                                    {stat.description}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <div className="border-gray-500 border-b-[0.5px] mt-6 md:mt-10"></div>

                                    {/* CTA */}
                                    <motion.div
                                        key={idx + '-cta'}
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate="visible"
                                        transition={{ delay: 0.8 }}
                                        className="mt-6 flex items-center justify-center md:justify-start gap-2 cursor-pointer"
                                    >
                                        <Link to={data.path}
                                            target="_blank"
                                            className="text-sm sm:text-base md:text-lg text-white hover:text-blue-500 hover:underline">
                                            {data.cta.text}
                                        </Link>
                                        <span className="bg-white hover:bg-blue-500 hover:text-white text-blue-500 rounded-full p-1 flex items-center justify-center h-6 w-6">
                                            <ArrowRight />
                                        </span>
                                    </motion.div>
                                </div>

                                {/* Right Image */}
                                <motion.div
                                    key={idx + '-img'}
                                    variants={fadeUp}
                                    initial="hidden"
                                    animate="visible"
                                    transition={{ delay: 1 }}
                                    className="relative flex justify-center"
                                >
                                    {/* <img
                                        src={data.image.src}
                                        alt={data.image.alt}
                                        className={`w-[${data.image.width}px] relative z-10`}
                                    /> */}

                                        <img
                                            src={data.image.src}
                                            alt={data.image.alt}
                                            style={{
                                                width: `${data.image.width}px`,
                                                height: data.image.height ? `${data.image.height}px` : "auto",
                                            }}
                                            className="relative z-10"
                                        />

                                </motion.div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>


    );
};

export default AnalyticsSlider;

