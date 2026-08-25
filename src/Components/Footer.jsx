// import { FaFacebookF, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
// import { FaInstagram, FaYoutube } from "react-icons/fa";

// import { Field, Input, Label, Button } from "@headlessui/react";
// import { Link } from "react-router-dom";

// const Footer = () => {
//   console.log("Footer component rendered");
//   return (
//     <footer className="relative bg-gradient-to-br from-[#0B0223] via-[#150544] to-[#0B0223] text-gray-300 px-6 md:px-16 py-12">
//       {/* Newsletter Section */}
//       <div className="grid md:grid-cols-3 gap-8 relative z-10">
//         <div className="flex flex-col items-start space-y-5">
//           {/* Logo */}
//           <img
//             src="/assets/Header/vebsigns.png"
//             alt="Vebsigns Logo"
//             className="w-36 sm:w-48"
//           />

//           {/* Description */}
//           <p className="text-sm text-gray-400 leading-relaxed max-w-xs sm:max-w-sm">
//             Empower your business with innovative technology. Streamline
//             operations, enhance connectivity, and unlock growth with tailored IT
//             and IoT services.
//           </p>

//           {/* Social Icons */}
//           <div className="flex items-center space-x-4 text-gray-400 mt-2">
//             <a
//               href="https://www.facebook.com/VebsignsTechnologies/"
//               aria-label="Facebook"
//               className="hover:text-white transition-colors duration-200"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <FaFacebookF className="text-lg sm:text-xl" />
//             </a>
//             <a
//               href="https://x.com/vebsigns"
//               aria-label="Twitter"
//               className="hover:text-white transition-colors duration-200"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <FaXTwitter className="text-lg sm:text-xl" />
//             </a>
//             <a
//               href="https://www.linkedin.com/company/vebsigns/"
//               aria-label="LinkedIn"
//               className="hover:text-white transition-colors duration-200"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <FaLinkedinIn className="text-lg sm:text-xl" />
//             </a>
//             <a
//               href="https://www.instagram.com/vebsigns/"
//               aria-label="Instagram"
//               className="hover:text-white transition-colors duration-200"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <FaInstagram className="text-lg sm:text-xl" />
//             </a>
//             <a
//               href="https://www.youtube.com/channel/UC1vWQgIJIrHZcrjKL-eTsiQ"
//               aria-label="YouTube"
//               className="hover:text-white transition-colors duration-200"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <FaYoutube className="text-lg sm:text-xl" />
//             </a>
//           </div>
//         </div>

//         {/* Links Section */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
//           <div>
//             <h4 className="font-semibold mb-3 text-base">IT Services</h4>
//             <ul className="space-y-2">
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   UI/UX
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Website Development
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Mobile Application Development
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   AI
//                 </a>
//               </li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="font-semibold mb-3 text-base">IoT Services</h4>
//             <ul className="space-y-2">
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 
//                  after:content-[''] after:absolute after:left-0 after:bottom-0 
//                  after:h-[1px] after:w-0 after:bg-yellow-400 
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   IoT Product Development
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 
//                  after:content-[''] after:absolute after:left-0 after:bottom-0 
//                  after:h-[1px] after:w-0 after:bg-yellow-400 
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Bulk Manufacturing & Device Management
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 
//                  after:content-[''] after:absolute after:left-0 after:bottom-0 
//                  after:h-[1px] after:w-0 after:bg-yellow-400 
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Implementation & System Integration
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 
//                  after:content-[''] after:absolute after:left-0 after:bottom-0 
//                  after:h-[1px] after:w-0 after:bg-yellow-400 
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Strategic & Advisory Services
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="relative hover:text-white transition duration-300 
//                  after:content-[''] after:absolute after:left-0 after:bottom-0 
//                  after:h-[1px] after:w-0 after:bg-yellow-400 
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Predictive Maintenance & Analytics
//                 </a>
//               </li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="font-semibold mb-3 text-base">Quick Links</h4>
//             <ul className="space-y-2">
//               <li>
//                 <Link
//                   to="/about"
//                   className="relative hover:text-white transition duration-300
//                  after:content-[''] after:absolute after:left-0 after:bottom-0
//                  after:h-[1px] after:w-0 after:bg-yellow-400
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/hire-developers"
//                   className="relative hover:text-white transition duration-300
//                  after:content-[''] after:absolute after:left-0 after:bottom-0
//                  after:h-[1px] after:w-0 after:bg-yellow-400
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Hire Developers
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/careers"
//                   className="relative hover:text-white transition duration-300
//                  after:content-[''] after:absolute after:left-0 after:bottom-0
//                  after:h-[1px] after:w-0 after:bg-yellow-400
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Careers
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/contact"
//                   className="relative hover:text-white transition duration-300
//                  after:content-[''] after:absolute after:left-0 after:bottom-0
//                  after:h-[1px] after:w-0 after:bg-yellow-400
//                  after:transition-all after:duration-300 hover:after:w-full"
//                 >
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Locations */}
//         <div class="flex flex-col space-y-8 md:ml-12 ml-0">
//           {/*  */}
          
//           <div class="flex items-center space-x-3">
//             <img
//               src="/assets/HomePage/Pune.png"
//               className="w-[80px]"
//               alt="India Icon"
//             />
//             <div class="flex flex-col">
//               <h4 class="text-base font-semibold ">Head office - Pune, India</h4>
//               <p class="text-xs font-medium text-white">221, 911 Gera Imperium Rise, Hinjewadi Phase - 2, Pune, Maharashtra 411057</p>
//             </div>
//           </div>

//           <div class="flex items-center space-x-3">
//             <img
//             src="/assets/HomePage/Hyderabad.png"
//             className="w-[80px]"
//             alt="India Icon"
//           />
//             <div class="flex flex-col">
//               <h4 class="text-base font-semibold ">Branch office - Hyderabad, India</h4>
//               <p class="text-xs font-medium text-white">Unit No 405-411, 4th Floor, Bizness Square Junction, opposite Hitex Road,
//                     Jubilee Enclave, HITEC City, Madhapur, Hyderabad, Telangana 500081</p>
//             </div>
//           </div>

//           <div class="flex items-center space-x-5">
//             <img
//             src="/assets/HomePage/Canada.png"
//             className="w-[80px]"
//             alt="Canada Icon"
//           />
//             <div class="flex flex-col">
//               <h4 class="text-base font-semibold ">Canada</h4>
//               <p class="text-xs font-medium text-white">209 - Fort York, Toronto - M5V 3K9</p>
//             </div>
//           </div>


//         </div>
//       </div>

//       {/* Divider */}
//       <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 relative z-10">
//         <p>Copyright © 2020 - 2025 Vebsigns. All Rights Reserved.</p>

//         {/* Social Icons */}
//         {/* <div className="flex space-x-4 mt-4 md:mt-0">
//                     <a href="#" className="hover:text-white"><FaFacebookF /></a>
//                     <a href="#" className="hover:text-white"><FaXTwitter /></a>
//                     <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
//                 </div> */}
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import { FaFacebookF, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { FaInstagram, FaYoutube } from "react-icons/fa";

import { Field, Input, Label, Button } from "@headlessui/react";
import { Link } from "react-router-dom";

const Footer = () => {
  console.log("Footer component rendered");

  return (
    <footer className="relative bg-gradient-to-br from-[#0B0223] via-[#150544] to-[#0B0223] text-gray-300 px-6 md:px-16 py-12">
      {/* Main Footer */}
      <div className="grid md:grid-cols-12 gap-10 relative z-10">

        {/* Logo / About Section */}
        <div className="md:col-span-3 flex flex-col items-start space-y-5">
          {/* Logo */}
          <img
            src="/assets/Header/vebsigns.png"
            alt="Vebsigns Logo"
            className="w-36 sm:w-48"
          />

          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs sm:max-w-sm">
            Empower your business with innovative technology. Streamline
            operations, enhance connectivity, and unlock growth with tailored IT
            and IoT services.
          </p>

          {/* Social Icons */}
          <div className="flex items-center space-x-4 text-gray-400 mt-2">
            <a
              href="https://www.facebook.com/VebsignsTechnologies/"
              aria-label="Facebook"
              className="hover:text-white transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="text-lg sm:text-xl" />
            </a>

            <a
              href="https://x.com/vebsigns"
              aria-label="Twitter"
              className="hover:text-white transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaXTwitter className="text-lg sm:text-xl" />
            </a>

            <a
              href="https://www.linkedin.com/company/vebsigns/"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn className="text-lg sm:text-xl" />
            </a>

            <a
              href="https://www.instagram.com/vebsigns/"
              aria-label="Instagram"
              className="hover:text-white transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="text-lg sm:text-xl" />
            </a>

            <a
              href="https://www.youtube.com/channel/UC1vWQgIJIrHZcrjKL-eTsiQ"
              aria-label="YouTube"
              className="hover:text-white transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="text-lg sm:text-xl" />
            </a>
          </div>
        </div>

        {/* Services Section */}
        {/* Services Section */}
<div className="md:col-span-6">
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

    {/* IT Services */}
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="w-2 h-2 rounded-full bg-yellow-400"></span>

        <h4 className="font-semibold text-base text-white">
          IT Services
        </h4>
      </div>

      <ul className="space-y-3 text-sm">
        <li>
          <a
            href="/uiux"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-yellow-400">-</span>
            <span>UI/UX</span>
          </a>
        </li>

        <li>
          <a
            href="/website-design"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-yellow-400">-</span>
            <span>Website Development</span>
          </a>
        </li>

        <li>
          <a
            href="/app-design"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-yellow-400">-</span>
            <span className="leading-snug">
              Mobile Application Development
            </span>
          </a>
        </li>

        <li>
          <a
            href="ai-ml-strategy"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-yellow-400">-</span>
            <span>AI</span>
          </a>
        </li>
      </ul>
    </div>

    {/* IoT Services */}
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>

        <h4 className="font-semibold text-base text-white">
          IoT Services
        </h4>
      </div>

      <ul className="space-y-3 text-sm">
        <li>
          <a
            href="/iot-product-development"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-cyan-400">-</span>
            <span className="leading-snug">
              IoT Product Development
            </span>
          </a>
        </li>

        <li>
          <a
            href="/bulk-manufacturing"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-cyan-400">-</span>
            <span className="leading-snug">
              Bulk Manufacturing & Device Management
            </span>
          </a>
        </li>

        <li>
          <a
            href="/implementation-system-integration"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-cyan-400">-</span>
            <span className="leading-snug">
              Implementation & System Integration
            </span>
          </a>
        </li>

        <li>
          <a
            href="/strategic-advisory-services"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-cyan-400">-</span>
            <span className="leading-snug">
              Strategic & Advisory Services
            </span>
          </a>
        </li>

        <li>
          <a
            href="/predictive-maintenance"
            className="group flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-cyan-400">-</span>
            <span className="leading-snug">
              Predictive Maintenance & Analytics
            </span>
          </a>
        </li>
      </ul>
    </div>

    {/* Quick Links */}
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="w-2 h-2 rounded-full bg-purple-400"></span>

        <h4 className="font-semibold text-base text-white">
          Quick Links
        </h4>
      </div>

      <ul className="space-y-3 text-sm">
        <li>
          <Link
            to="/about"
            className="flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-purple-400">-</span>
            <span>About Us</span>
          </Link>
        </li>

        <li>
          <Link
            to="/hire-developers"
            className="flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-purple-400">-</span>
            <span>Hire Developers</span>
          </Link>
        </li>

        <li>
          <Link
            to="/careers"
            className="flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-purple-400">-</span>
            <span>Careers</span>
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="flex items-start gap-2 text-gray-300 hover:text-white transition duration-300"
          >
            <span className="text-purple-400">-</span>
            <span>Contact</span>
          </Link>
        </li>
      </ul>
    </div>

  </div>
</div>


        {/* Locations */}
        <div className="md:col-span-3 flex flex-col space-y-8 md:ml-4 ml-0">

          {/* Pune */}
          <div className="flex items-center space-x-3">
            <img
              src="/assets/HomePage/Pune.png"
              className="w-[80px]"
              alt="India Icon"
            />

            <div className="flex flex-col">
              <h4 className="text-base font-semibold">
                Head office - Pune, India
              </h4>

              <p className="text-xs font-medium text-white">
                221, 911 Gera Imperium Rise, Hinjewadi Phase - 2, Pune,
                Maharashtra 411057
              </p>
            </div>
          </div>

          {/* Hyderabad */}
         <div className="flex items-center space-x-3">
  <img
    src="/assets/HomePage/Hyderabad.png"
    className="w-[80px] shrink-0"
    alt="India Icon"
  />

  <div className="flex flex-col">
    <h4 className="text-base font-semibold whitespace-nowrap">
      Branch office - Hyderabad, India
    </h4>

    <p className="text-xs font-medium text-white">
      Unit No 405-411, 4th Floor, Bizness Square Junction, opposite
      Hitex Road, Jubilee Enclave, HITEC City, Madhapur, Hyderabad,
      Telangana 500081
    </p>
  </div>
</div>

          {/* Canada */}
          <div className="flex items-center space-x-5">
            <img
              src="/assets/HomePage/Canada.png"
              className="w-[80px]"
              alt="Canada Icon"
            />

            <div className="flex flex-col">
              <h4 className="text-base font-semibold">
                Canada
              </h4>

              <p className="text-xs font-medium text-white">
                209 - Fort York, Toronto - M5V 3K9
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 relative z-10">
        <p>Copyright © 2020 - 2025 Vebsigns. All Rights Reserved.</p>

        {/* Social Icons */}
        {/* 
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-white">
            <FaXTwitter />
          </a>
          <a href="#" className="hover:text-white">
            <FaLinkedinIn />
          </a>
        </div> 
        */}
      </div>
    </footer>
  );
};

export default Footer;
