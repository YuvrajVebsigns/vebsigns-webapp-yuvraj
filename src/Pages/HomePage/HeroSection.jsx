// // import React, { useEffect, useState } from 'react'
// // import { motion } from "framer-motion";
// // import { useNavigate } from 'react-router-dom';



// // const HeroSection = () => {
// //     const navigate = useNavigate();

// //     const [isMobile, setIsMobile] = useState(false);
// //     useEffect(() => {
// //         // Function to check if viewport is mobile
// //         const checkMobile = () => {
// //             setIsMobile(window.innerWidth <= 768); // Adjust breakpoint as needed
// //         };

// //         // Check initially
// //         checkMobile();

// //         // Add event listener for window resize
// //         window.addEventListener('resize', checkMobile);

// //         // Cleanup
// //         return () => window.removeEventListener('resize', checkMobile);
// //     }, []);
// //     const containerVariants = {
// //         hidden: {},
// //         visible: {
// //             transition: {
// //                 staggerChildren: 0.3, // delay between each child animation
// //             },
// //         },
// //     };

// //     const itemVariants = {
// //         hidden: { opacity: 0, x: -50 }, // start left and invisible
// //         visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }, // slide in from left
// //     };

// //     return (
// //         <div>
// //             {/* Mobile View code start */}
// //             {isMobile ? (
// //                 <div className="w-full  flex items-center justify-center mt-24">
// //                     {/* <div className="relative bg-gradient-to-b from-[#0a0220] to-[#120536]  w-[1200px] h-[223px] sm:w-[80vw] sm:h-[50vw] transform scale-[1] sm:scale-[0.8] overflow-hidden"> */}
// //                     <div className="relative bg-gradient-to-r from-[#3DB6D9] via-[#3FBEB9] to-[#42C897] w-[1200px] h-[223px] sm:w-[80vw] sm:h-[50vw] transform scale-[1] sm:scale-[0.8] overflow-hidden">
// //                         {/* All your content goes here */}
// //                         <img
// //                             src="/assets/HomePage/Subtract.svg"
// //                             alt="Bg white"
// //                             className="max-w-full h-auto absolute left-[2%] top-[10%] w-[96%]  z-0 "
// //                         />
// //                         <img
// //                             src="/assets/HomePage/image-12.png"
// //                             alt="Man with Lappy"
// //                             className="absolute left-[-10%] top-[5%] w-[62%]  z-10"
// //                         />
// //                         <motion.img
// //                             src="/assets/HomePage/image-13.png"
// //                             alt="RecorderImage"
// //                             className="absolute left-[30%] top-[7%] w-[10%] z-30"
// //                             animate={{ y: [0, -10, 0] }}   // move up 15px
// //                             transition={{
// //                                 duration: 2.5,                // slightly slower
// //                                 repeat: Infinity,
// //                                 ease: "easeInOut",
// //                             }}
// //                         />
// //                         <motion.img
// //                             src="/assets/HomePage/image-16.png"
// //                             alt="RecorderImage"
// //                             className="absolute left-[40%] top-[50%] w-[10%] z-0"
// //                             animate={{ y: [0, -10, 0] }}   // move up 20px
// //                             transition={{
// //                                 duration: 3,                  // slower, different timing
// //                                 repeat: Infinity,
// //                                 ease: "easeInOut",
// //                                 delay: 0.5,                   // start slightly later
// //                             }}
// //                         />
// //                         <motion.img
// //                             src="/assets/HomePage/Rectangle.svg"
// //                             alt="Laptop Shadow"
// //                             className="absolute left-[22%] transform -translate-x-3/7 -translate-y-2/9 top-[18%] w-[52%] z-20"
// //                             animate={{ opacity: [0, 0.8, 0] }} // fade in, then out
// //                             transition={{
// //                                 duration: 2,   // total time for one cycle
// //                                 repeat: Infinity, // loop forever
// //                                 ease: "easeInOut"
// //                             }}
// //                         />

// //                         <motion.div
// //                             className="absolute  top-[19%] left-[53%] w-[100%] z-40 flex flex-col items-start space-y-1 "
// //                             variants={containerVariants}
// //                             initial="hidden"
// //                             animate="visible"
// //                         >
// //                             <motion.h2
// //                                 className="text-[10px] uppercase font-semibold text-[#1b4bf0]"
// //                                 variants={itemVariants}
// //                             >
// //                                 Where Data and AI
// //                             </motion.h2>

// //                             <motion.span
// //                                 className="text-[16px] uppercase font-bold text-[#15042e]"
// //                                 variants={itemVariants}
// //                             >
// //                                 Come to life
// //                             </motion.span>

// //                             <motion.span
// //                                 className="text-[7px] text-[#7c728a]"
// //                                 variants={itemVariants}
// //                             >
// //                                 Everybody's ready for AI except your data
// //                             </motion.span>

// //                             <motion.button
// //                                 className="mt-1 px-1 py-1 h-[30px] w-[130px] text-[8px] bg-[#1b4bf0] text-white font-light rounded-full hover:bg-[#ecf00c] hover:text-black transition flex items-center justify-center gap-2"
// //                                 variants={itemVariants}
// //                                 onClick={() => navigate("/contact")}
// //                             >
// //                                 Building wealth, creating futures.
// //                             </motion.button>
// //                         </motion.div>
// //                     </div>
// //                 </div>
// //             ) : (

// //                 <div className="w-full overflow-hidden mt-24">
// //                     <div className="bg-gradient-to-r from-[#3DB6D9] via-[#3FBEB9] to-[#42C897] h-[100vh] md:h-[100vh] sm:h-[60vh] flex items-center justify-center relative">
// //                         {/* <div className="bg-[#15042E]  h-[100vh] md:h-[100vh] sm:h-[60vh] flex items-center justify-center relative"> */}
// //                         {/* Background white shape */}
// //                         <img
// //                             src="/assets/HomePage/Subtract.svg"
// //                             alt="Bg white"
// //                             className="max-w-full h-auto z-0 "
// //                         />

// //                         {/* Man with laptop (middle layer) */}
// //                         <img
// //                             src="/assets/HomePage/image-12.png"
// //                             alt="Man with Lappy"
// //                             className="absolute left-1/4 transform -translate-x-1/2 w-[831px] z-10"
// //                         />
// //                         {/* Recorder image floating on top of man */}
// //                         <motion.img
// //                             src="/assets/HomePage/image-13.png"
// //                             alt="RecorderImage"
// //                             className="absolute left-[35%] top-[10%] w-[100px] z-30"
// //                             animate={{ y: [0, -15, 0] }}   // move up 15px
// //                             transition={{
// //                                 duration: 2.5,                // slightly slower
// //                                 repeat: Infinity,
// //                                 ease: "easeInOut",
// //                             }}
// //                         />

// //                         <motion.img
// //                             src="/assets/HomePage/image-16.png"
// //                             alt="RecorderImage"
// //                             className="absolute left-[42%] top-[45%] w-[90px] z-0"
// //                             animate={{ y: [0, -20, 0] }}   // move up 20px
// //                             transition={{
// //                                 duration: 3,                  // slower, different timing
// //                                 repeat: Infinity,
// //                                 ease: "easeInOut",
// //                                 delay: 0.5,                   // start slightly later
// //                             }}
// //                         />

// //                         <motion.img
// //                             src="/assets/HomePage/image-14.png"
// //                             alt="RecorderImage"
// //                             className="absolute left-[2%] top-[35%] w-[60px] z-0"
// //                             animate={{ y: [0, -10, 0] }}   // move up 10px
// //                             transition={{
// //                                 duration: 2,                  // faster
// //                                 repeat: Infinity,
// //                                 ease: "easeInOut",
// //                                 delay: 1,                     // start later
// //                             }}
// //                         />
// //                         {/* Laptop shadow with Framer Motion */}
// //                         <motion.img
// //                             src="/assets/HomePage/Rectangle.svg"
// //                             alt="Laptop Shadow"
// //                             className="absolute left-26/100 transform -translate-x-3/7 -translate-y-2/9 w-[730px] top-18 z-20"
// //                             animate={{ opacity: [0, 0.8, 0] }} // fade in, then out
// //                             transition={{
// //                                 duration: 2,   // total time for one cycle
// //                                 repeat: Infinity, // loop forever
// //                                 ease: "easeInOut"
// //                             }}
// //                         />
// //                         {/* Hello text on the right side */}
// //                         <motion.div
// //                             className="absolute  top-[22%] right-[15%] z-40 flex flex-col items-start space-y-1 max-w-[450px]"
// //                             variants={containerVariants}
// //                             initial="hidden"
// //                             animate="visible"
// //                         >
// //                             <motion.h2
// //                                 className="text-[32px] uppercase font-semibold text-[#1b4bf0]"
// //                                 variants={itemVariants}
// //                             >
// //                                 Where Data and AI
// //                             </motion.h2>

// //                             <motion.span
// //                                 className="text-[64px] uppercase font-bold text-[#15042e]"
// //                                 variants={itemVariants}
// //                             >
// //                                 Come to life
// //                             </motion.span>

// //                             <motion.span
// //                                 className="text-base text-[#7c728a]"
// //                                 variants={itemVariants}
// //                             >
// //                                 Everybody's ready for AI except your data
// //                             </motion.span>

// //                             <motion.button
// //                                 className="mt-4 px-6 py-3 h-[63px] w-[350px] bg-[#1b4bf0] text-white font-light rounded-full hover:bg-[#ecf00c] hover:text-black transition flex items-center justify-center gap-2"
// //                                 variants={itemVariants}
// //                                 onClick={() => navigate("/contact")}
// //                             >
// //                                 Building wealth, creating futures.
// //                             </motion.button>
// //                         </motion.div>
// //                     </div>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // }

// // export default HeroSection



// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import { useNavigate } from 'react-router-dom';

// const HeroSection = () => {
//     const navigate = useNavigate();

//     const [isMobile, setIsMobile] = useState(false);

//     useEffect(() => {
//         const checkMobile = () => {
//             setIsMobile(window.innerWidth <= 768);
//         };

//         checkMobile();

//         window.addEventListener('resize', checkMobile);

//         return () => window.removeEventListener('resize', checkMobile);
//     }, []);

//     /* =========================================================
//        TEXT ANIMATION
//        Fade only - NO horizontal movement
//     ========================================================= */

//     const containerVariants = {
//         hidden: {},
//         visible: {
//             transition: {
//                 staggerChildren: 0.3,
//             },
//         },
//     };

//     // const itemVariants = {
//     //     hidden: {
//     //         opacity: 0,
//     //     },
//     //     visible: {
//     //         opacity: 1,
//     //         transition: {
//     //             duration: 0.8,
//     //             ease: 'easeOut',
//     //         },
//     //     },
//     // };

//     const itemVariants = {
//          hidden: { opacity: 0, x: -50 }, // start left and invisible
//          visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }, // slide in from left
//      };

//     return (
//         <div className="w-full overflow-hidden">

//             {/* =========================================================
//                 MOBILE VIEW
//             ========================================================= */}

//             {isMobile ? (
//                 <div className="w-full flex items-center justify-center mt-24">
//                     <div
//                         className="
//                             relative
//                             bg-gradient-to-r
//                             from-[#3DB6D9]
//                             via-[#3FBEB9]
//                             to-[#42C897]
//                             w-full
//                             h-[223px]
//                             overflow-hidden
//                         "
//                     >

//                         {/* =================================================
//                             WHITE BACKGROUND
//                         ================================================= */}

//                         <img
//                             src="/assets/HomePage/Subtract.svg"
//                             alt="Bg white"
//                             className="
//                                 absolute
//                                 left-[2%]
//                                 top-[10%]
//                                 w-[96%]
//                                 h-auto
//                                 z-0
//                             "
//                         />

//                         {/* =================================================
//                             MAN WITH LAPTOP - MOBILE
//                             FIXED PIXEL SIZE / POSITION
//                         ================================================= */}

//                         <img
//                             src="/assets/HomePage/image-12.png"
//                             alt="Man with Laptop"
//                             className="
//                                 absolute
//                                 left-[20px]
//                                 bottom-[5px]
//                                 w-[280px]
//                                 h-auto
//                                 object-contain
//                                 z-10
//                             "
//                         />

//                         {/* =================================================
//                             FLOATING RECORDER
//                         ================================================= */}

//                         <motion.img
//                             src="/assets/HomePage/image-13.png"
//                             alt="Recorder"
//                             className="
//                                 absolute
//                                 left-[30%]
//                                 top-[7%]
//                                 w-[10%]
//                                 z-30
//                             "
//                             animate={{
//                                 y: [0, -10, 0],
//                             }}
//                             transition={{
//                                 duration: 2.5,
//                                 repeat: Infinity,
//                                 ease: 'easeInOut',
//                             }}
//                         />

//                         {/* =================================================
//                             FLOATING IMAGE
//                         ================================================= */}

//                         <motion.img
//                             src="/assets/HomePage/image-16.png"
//                             alt="Floating Element"
//                             className="
//                                 absolute
//                                 left-[40%]
//                                 top-[50%]
//                                 w-[10%]
//                                 z-0
//                             "
//                             animate={{
//                                 y: [0, -10, 0],
//                             }}
//                             transition={{
//                                 duration: 3,
//                                 repeat: Infinity,
//                                 ease: 'easeInOut',
//                                 delay: 0.5,
//                             }}
//                         />

//                         {/* =================================================
//                             LAPTOP SHADOW - MOBILE
//                             FIXED PIXEL SIZE / POSITION
//                         ================================================= */}

//                         <motion.img
//                             src="/assets/HomePage/Rectangle.svg"
//                             alt="Laptop Shadow"
//                             className="
//                                 absolute
//                                 left-[70px]
//                                 top-[40px]
//                                 w-[300px]
//                                 h-auto
//                                 z-20
//                             "
//                             animate={{
//                                 opacity: [0, 0.8, 0],
//                             }}
//                             transition={{
//                                 duration: 2,
//                                 repeat: Infinity,
//                                 ease: 'easeInOut',
//                             }}
//                         />

//                         {/* =================================================
//                             MOBILE TEXT
//                         ================================================= */}

//                         <motion.div
//                             className="
//                                 absolute
//                                 top-[19%]
//                                 left-[53%]
//                                 z-40
//                                 flex
//                                 flex-col
//                                 items-start
//                                 w-[180px]
//                             "
//                             variants={containerVariants}
//                             initial="hidden"
//                             animate="visible"
//                         >

//                             {/* Small Heading */}

//                             <motion.h2
//                                 className="
//                                     m-0
//                                     p-0
//                                     text-[10px]
//                                     uppercase
//                                     font-semibold
//                                     text-[#1b4bf0]
//                                     whitespace-nowrap
//                                     leading-none
//                                 "
//                                 variants={itemVariants}
//                             >
//                                 Where Data and AI
//                             </motion.h2>

//                             {/* Main Heading */}

//                             <motion.span
//                                 className="
//                                     block
//                                     mt-[10px]
//                                     text-[16px]
//                                     uppercase
//                                     font-bold
//                                     text-[#15042e]
//                                     whitespace-nowrap
//                                     leading-none
//                                 "
//                                 variants={itemVariants}
//                             >
//                                 Come to life
//                             </motion.span>

//                             {/* Description */}

//                             <motion.span
//                                 className="
//                                     block
//                                     mt-[12px]
//                                     text-[7px]
//                                     text-[#7c728a]
//                                     whitespace-nowrap
//                                     leading-none
//                                 "
//                                 variants={itemVariants}
//                             >
//                                 Everybody's ready for AI except your data
//                             </motion.span>

//                             {/* Button */}

//                             <motion.button
//                                 className="
//                                     mt-[12px]
//                                     w-[130px]
//                                     h-[30px]
//                                     px-1
//                                     py-1
//                                     text-[8px]
//                                     bg-[#1b4bf0]
//                                     text-white
//                                     font-light
//                                     rounded-full
//                                     hover:bg-[#ecf00c]
//                                     hover:text-black
//                                     transition
//                                     flex
//                                     items-center
//                                     justify-center
//                                     gap-2
//                                     whitespace-nowrap
//                                 "
//                                 variants={itemVariants}
//                                 onClick={() => navigate('/contact')}
//                             >
//                                 Building wealth, creating futures.
//                             </motion.button>

//                         </motion.div>
//                     </div>
//                 </div>
//             ) : (

//                 /* =========================================================
//                    DESKTOP / TABLET VIEW
//                 ========================================================= */

//                 <div className="w-full overflow-hidden mt-24">

//                     <div
//                         className="
//                             relative
//                             w-full
//                             h-[calc(100vh-96px)]
//                             min-h-[650px]
//                             max-h-[900px]
//                             bg-gradient-to-r
//                             from-[#3DB6D9]
//                             via-[#3FBEB9]
//                             to-[#42C897]
//                             overflow-hidden
//                         "
//                     >

//                         {/* =================================================
//                             WHITE BACKGROUND SHAPE
//                         ================================================= */}

//                         <img
//                             src="/assets/HomePage/Subtract.svg"
//                             alt="Bg white"
//                             className="
//                                 absolute
//                                 left-[5%]
//                                 top-[10%]
//                                 w-[90%]
//                                 h-auto
//                                 max-w-none
//                                 z-0
//                             "
//                         />

//                         {/* =================================================
//                             MAN WITH LAPTOP

//                             IMPORTANT:
//                             FIXED PIXEL POSITION
//                             FIXED PIXEL WIDTH

//                             No %
//                             No vw
//                             No vh
//                         ================================================= */}

//                         <img
//                             src="/assets/HomePage/image-12.png"
//                             alt="Man with Laptop"
//                             className="
//                                 absolute
//                                 left-[20px]
//                                 bottom-[20px]
//                                 w-[630px]
//                                 h-auto
//                                 max-w-none
//                                 object-contain
//                                 z-10
//                             "
//                         />

//                         {/* =================================================
//                             FLOATING RECORDER
//                         ================================================= */}

//                         <motion.img
//                             src="/assets/HomePage/image-13.png"
//                             alt="Recorder"
//                             className="
//                                 absolute
//                                 left-[35%]
//                                 top-[10%]
//                                 w-[100px]
//                                 z-30
//                             "
//                             animate={{
//                                 y: [0, -15, 0],
//                             }}
//                             transition={{
//                                 duration: 2.5,
//                                 repeat: Infinity,
//                                 ease: 'easeInOut',
//                             }}
//                         />

//                         {/* =================================================
//                             FLOATING IMAGE 16
//                         ================================================= */}

//                         <motion.img
//                             src="/assets/HomePage/image-16.png"
//                             alt="Floating Element"
//                             className="
//                                 absolute
//                                 left-[47%]
//                                 top-[45%]
//                                 w-[90px]
//                                 z-0
//                             "
//                             animate={{
//                                 y: [0, -20, 0],
//                             }}
//                             transition={{
//                                 duration: 3,
//                                 repeat: Infinity,
//                                 ease: 'easeInOut',
//                                 delay: 0.5,
//                             }}
//                         />

//                         {/* =================================================
//                             FLOATING IMAGE 14
//                         ================================================= */}

//                         <motion.img
//                             src="/assets/HomePage/image-14.png"
//                             alt="Floating Element"
//                             className="
//                                 absolute
//                                 left-[2%]
//                                 top-[35%]
//                                 w-[60px]
//                                 z-0
//                             "
//                             animate={{
//                                 y: [0, -10, 0],
//                             }}
//                             transition={{
//                                 duration: 2,
//                                 repeat: Infinity,
//                                 ease: 'easeInOut',
//                                 delay: 1,
//                             }}
//                         />

//                         {/* =================================================
//                             LAPTOP SHADOW

//                             IMPORTANT:
//                             FIXED PIXEL POSITION
//                             FIXED PIXEL WIDTH

//                             This prevents movement during browser zoom.
//                         ================================================= */}

//                         <motion.img
//                             src="/assets/HomePage/Rectangle.svg"
//                             alt="Laptop Shadow"
//                             className="
//                                 absolute
//                                 left-[111px]
//                                 top-[18px]
//                                 w-[550px]
//                                 h-auto
//                                 max-w-none
//                                 z-20
//                             "
//                             animate={{
//                                 opacity: [0, 0.8, 0],
//                             }}
//                             transition={{
//                                 duration: 2,
//                                 repeat: Infinity,
//                                 ease: 'easeInOut',
//                             }}
//                         />

//                         {/* =================================================
//                             RIGHT SIDE CONTENT
//                             FIXED PIXEL POSITION + SIZE
//                         ================================================= */}

//                         <div
//                             className="
//                                 absolute
//                                 inset-0
//                                 z-40
//                                 pointer-events-none
//                             "
//                         >

//                             <motion.div
//                                 className="
//                                     absolute
//                                     left-[54%]
//                                     top-[22%]
//                                     w-[560px]
//                                     h-auto
//                                     flex
//                                     flex-col
//                                     items-start
//                                     pointer-events-auto
//                                 "
//                                 variants={containerVariants}
//                                 initial="hidden"
//                                 animate="visible"
//                             >

//                                 {/* =================================================
//                                     SMALL HEADING
//                                 ================================================= */}

//                                 <motion.h2
//                                     className="
//                                         m-0
//                                         p-0
//                                         text-[32px]
//                                         uppercase
//                                         font-semibold
//                                         text-[#1b4bf0]
//                                         whitespace-nowrap
//                                         leading-none
//                                     "
//                                     variants={itemVariants}
//                                 >
//                                     Where Data and AI
//                                 </motion.h2>

//                                 {/* =================================================
//                                     MAIN HEADING
//                                 ================================================= */}

//                                 <motion.span
//                                     className="
//                                         block
//                                         mt-[24px]
//                                         text-[64px]
//                                         uppercase
//                                         font-bold
//                                         text-[#15042e]
//                                         whitespace-nowrap
//                                         leading-none
//                                     "
//                                     variants={itemVariants}
//                                 >
//                                     Come to life
//                                 </motion.span>

//                                 {/* =================================================
//                                     DESCRIPTION
//                                 ================================================= */}

//                                 <motion.span
//                                     className="
//                                         block
//                                         mt-[28px]
//                                         text-[16px]
//                                         text-[#7c728a]
//                                         whitespace-nowrap
//                                         leading-none
//                                     "
//                                     variants={itemVariants}
//                                 >
//                                     Everybody's ready for AI except your data
//                                 </motion.span>

//                                 {/* =================================================
//                                     CTA BUTTON
//                                 ================================================= */}

//                                 <motion.button
//                                     className="
//                                         mt-[32px]
//                                         w-[350px]
//                                         h-[63px]
//                                         px-[24px]
//                                         py-[12px]
//                                         text-[16px]
//                                         bg-[#1b4bf0]
//                                         text-white
//                                         font-light
//                                         rounded-full
//                                         hover:bg-[#ecf00c]
//                                         hover:text-black
//                                         transition
//                                         flex
//                                         items-center
//                                         justify-center
//                                         gap-2
//                                         whitespace-nowrap
//                                     "
//                                     variants={itemVariants}
//                                     onClick={() => navigate('/contact')}
//                                 >
//                                     Building wealth, creating futures.
//                                 </motion.button>

//                             </motion.div>
//                         </div>

//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default HeroSection;


import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
    const navigate = useNavigate();

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkMobile();

        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    /* =========================================================
       TEXT ANIMATION
    ========================================================= */

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            x: -30,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
            },
        },
    };

    return (
        <div className="w-full overflow-hidden">

            {/* =========================================================
                MOBILE VIEW
            ========================================================= */}

            {isMobile ? (
                <section className="w-full mt-24 px-0 overflow-hidden">

                    <div
                        className="
                            relative
                            w-full
                            h-[230px]
                            xs:h-[250px]
                            sm:h-[280px]
                            overflow-hidden
                            bg-gradient-to-r
                            from-[#3DB6D9]
                            via-[#3FBEB9]
                            to-[#42C897]
                        "
                    >

                        {/* =================================================
                            WHITE BACKGROUND
                        ================================================= */}

                        <img
                            src="/assets/HomePage/Subtract.svg"
                            alt="Background"
                            className="
                                absolute
                                left-[2%]
                                top-[8%]
                                w-[96%]
                                h-auto
                                z-0
                            "
                        />

                        {/* =================================================
                            MAN WITH LAPTOP
                        ================================================= */}

                        <img
                            src="/assets/HomePage/image-12.png"
                            alt="Man with Laptop"
                            className="
                                absolute
                                left-[-5%]
                                bottom-0
                                w-[58%]
                                max-w-[330px]
                                h-auto
                                object-contain
                                z-10
                            "
                        />

                        {/* =================================================
                            FLOATING RECORDER
                        ================================================= */}

                        <motion.img
                            src="/assets/HomePage/image-13.png"
                            alt="Recorder"
                            className="
                                absolute
                                left-[31%]
                                top-[8%]
                                w-[9%]
                                max-w-[55px]
                                min-w-[28px]
                                h-auto
                                z-30
                            "
                            animate={{
                                y: [0, -8, 0],
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        {/* =================================================
                            FLOATING IMAGE
                        ================================================= */}

                        <motion.img
                            src="/assets/HomePage/image-16.png"
                            alt="Floating Element"
                            className="
                                absolute
                                left-[42%]
                                top-[48%]
                                w-[9%]
                                max-w-[55px]
                                min-w-[28px]
                                h-auto
                                z-0
                            "
                            animate={{
                                y: [0, -8, 0],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.5,
                            }}
                        />

                        {/* =================================================
                            LAPTOP SHADOW
                        ================================================= */}

                        <motion.img
                            src="/assets/HomePage/Rectangle.svg"
                            alt="Laptop Shadow"
                            className="
                                absolute
                                left-[4%]
                                top-[12%]
                                w-[55%]
                                max-width-[320px]
                                h-auto
                                z-20
                            "
                            animate={{
                                opacity: [0, 0.8, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        {/* =================================================
                            MOBILE CONTENT
                        ================================================= */}

                        <motion.div
                            className="
                                absolute
                                right-[4%]
                                top-[18%]
                                w-[48%]
                                max-w-[330px]
                                z-40
                                flex
                                flex-col
                                items-start
                            "
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >

                            {/* Small Heading */}

                            <motion.h2
                                className="
                                    m-0
                                    p-0
                                    text-[clamp(9px,2.5vw,15px)]
                                    uppercase
                                    font-semibold
                                    text-[#1b4bf0]
                                    leading-tight
                                "
                                variants={itemVariants}
                            >
                                Where Data and AI
                            </motion.h2>

                            {/* Main Heading */}

                            <motion.span
                                className="
                                    block
                                    mt-[8px]
                                    text-[clamp(15px,4.5vw,27px)]
                                    uppercase
                                    font-bold
                                    text-[#15042e]
                                    leading-tight
                                "
                                variants={itemVariants}
                            >
                                Come to life
                            </motion.span>

                            {/* Description */}

                            <motion.span
                                className="
                                    block
                                    mt-[8px]
                                    text-[clamp(7px,1.9vw,11px)]
                                    text-[#7c728a]
                                    leading-tight
                                    max-w-full
                                "
                                variants={itemVariants}
                            >
                                Everybody's ready for AI except your data
                            </motion.span>

                            {/* CTA */}

                            <motion.button
                                className="
                                    mt-[10px]
                                    w-full
                                    max-w-[190px]
                                    min-h-[28px]
                                    sm:min-h-[36px]
                                    px-3
                                    py-2
                                    text-[clamp(7px,2vw,11px)]
                                    bg-[#1b4bf0]
                                    text-white
                                    font-light
                                    rounded-full
                                    hover:bg-[#ecf00c]
                                    hover:text-black
                                    transition-colors
                                    duration-300
                                    flex
                                    items-center
                                    justify-center
                                    text-center
                                    leading-tight
                                "
                                variants={itemVariants}
                                onClick={() => navigate("/contact")}
                            >
                                Building wealth, creating futures.
                            </motion.button>

                        </motion.div>
                    </div>
                </section>

            ) : (

                /* =========================================================
                   DESKTOP / TABLET VIEW
                ========================================================= */

                <div className="w-full overflow-hidden mt-24">

                    <div
                        className="
                            relative
                            w-full
                            h-[calc(100vh-96px)]
                            min-h-[650px]
                            max-h-[900px]
                            bg-gradient-to-r
                            from-[#3DB6D9]
                            via-[#3FBEB9]
                            to-[#42C897]
                            overflow-hidden
                        "
                    >

                        {/* WHITE BACKGROUND */}

                        <img
                            src="/assets/HomePage/Subtract.svg"
                            alt="Background"
                            className="
                                absolute
                                left-[5%]
                                top-[10%]
                                w-[90%]
                                h-auto
                                max-w-none
                                z-0
                            "
                        />

                        {/* MAN WITH LAPTOP */}

                        <img
                            src="/assets/HomePage/image-12.png"
                            alt="Man with Laptop"
                            className="
                                absolute
                                left-[20px]
                                bottom-[20px]
                                w-[630px]
                                h-auto
                                max-w-none
                                object-contain
                                z-10
                            "
                        />

                        {/* FLOATING RECORDER */}

                        <motion.img
                            src="/assets/HomePage/image-13.png"
                            alt="Recorder"
                            className="
                                absolute
                                left-[35%]
                                top-[10%]
                                w-[100px]
                                z-30
                            "
                            animate={{
                                y: [0, -15, 0],
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        {/* FLOATING IMAGE 16 */}

                        <motion.img
                            src="/assets/HomePage/image-16.png"
                            alt="Floating Element"
                            className="
                                absolute
                                left-[47%]
                                top-[45%]
                                w-[90px]
                                z-0
                            "
                            animate={{
                                y: [0, -20, 0],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.5,
                            }}
                        />

                        {/* FLOATING IMAGE 14 */}

                        <motion.img
                            src="/assets/HomePage/image-14.png"
                            alt="Floating Element"
                            className="
                                absolute
                                left-[2%]
                                top-[35%]
                                w-[60px]
                                z-0
                            "
                            animate={{
                                y: [0, -10, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1,
                            }}
                        />

                        {/* LAPTOP SHADOW */}

                        <motion.img
                            src="/assets/HomePage/Rectangle.svg"
                            alt="Laptop Shadow"
                            className="
                                absolute
                                left-[111px]
                                top-[18px]
                                w-[550px]
                                h-auto
                                max-w-none
                                z-20
                            "
                            animate={{
                                opacity: [0, 0.8, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        {/* RIGHT SIDE CONTENT */}

                        <div
                            className="
                                absolute
                                inset-0
                                z-40
                                pointer-events-none
                            "
                        >

                            <motion.div
                                className="
                                    absolute
                                    left-[54%]
                                    top-[22%]
                                    w-[560px]
                                    h-auto
                                    flex
                                    flex-col
                                    items-start
                                    pointer-events-auto
                                "
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                            >

                                <motion.h2
                                    className="
                                        m-0
                                        p-0
                                        text-[32px]
                                        uppercase
                                        font-semibold
                                        text-[#1b4bf0]
                                        whitespace-nowrap
                                        leading-none
                                    "
                                    variants={itemVariants}
                                >
                                    Where Data and AI
                                </motion.h2>

                                <motion.span
                                    className="
                                        block
                                        mt-[24px]
                                        text-[64px]
                                        uppercase
                                        font-bold
                                        text-[#15042e]
                                        whitespace-nowrap
                                        leading-none
                                    "
                                    variants={itemVariants}
                                >
                                    Come to life
                                </motion.span>

                                <motion.span
                                    className="
                                        block
                                        mt-[28px]
                                        text-[16px]
                                        text-[#7c728a]
                                        whitespace-nowrap
                                        leading-none
                                    "
                                    variants={itemVariants}
                                >
                                    Everybody's ready for AI except your data
                                </motion.span>

                                <motion.button
                                    className="
                                        mt-[32px]
                                        w-[350px]
                                        h-[63px]
                                        px-[24px]
                                        py-[12px]
                                        text-[16px]
                                        bg-[#1b4bf0]
                                        text-white
                                        font-light
                                        rounded-full
                                        hover:bg-[#ecf00c]
                                        hover:text-black
                                        transition
                                        flex
                                        items-center
                                        justify-center
                                        gap-2
                                        whitespace-nowrap
                                    "
                                    variants={itemVariants}
                                    onClick={() => navigate("/contact")}
                                >
                                    Building wealth, creating futures.
                                </motion.button>

                            </motion.div>

                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default HeroSection;