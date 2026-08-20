// import Footer from "../../Components/Footer";
// import Header from "../../Components/Header";
// import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
// import { Fragment, useState } from "react";
// import { developerTabs } from "./developerTabs";
// import WhyChooseVebsigns from "./WhyChooseVebsigns";
// import { motion, AnimatePresence } from "framer-motion";
// import { Minus, Plus } from "lucide-react";
// import {
//   Field,
//   Label,
//   Input,
//   Select,
//   Textarea,
//   Description,
// } from "@headlessui/react";
// import {
//   Combobox,
//   ComboboxInput,
//   ComboboxButton,
//   ComboboxOption,
//   ComboboxOptions,
// } from "@headlessui/react";
// import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
// import clsx from "clsx";
// import { sendCareersData } from "../../api/api"; // Make sure your API method is correctly imported
// import toast from "react-hot-toast";
// import SEO from "../../Components/SEO";

// function classNames(...classes) {
//   return classes.filter(Boolean).join(" ");
// }
// const inquiries = [
//   { id: 1, name: "Flutter App Developer" },
//   { id: 2, name: "Android Developer" },
//   { id: 3, name: "iOS Developer" },
//   { id: 4, name: "PHP Developer" },
//   { id: 5, name: "Java Developer" },
//   { id: 6, name: "Python Developer" },
//   { id: 7, name: "ReactJS Developer" },
//   { id: 8, name: "NodeJS Developer" },
//   { id: 9, name: "NextJS Developer" },
//   { id: 10, name: "AngularJS Developer" },
//   { id: 11, name: "QA Engineer" },
//   { id: 12, name: "UI/UX Designer" },
//   { id: 13, name: "Business Development Executives" },
//   { id: 14, name: "CMO" },
//   { id: 15, name: "Business Development Manager" },
// ];

// const experience = [
//   { id: 1, name: "Fresher" },
//   { id: 2, name: "Less Than 1 Year" },
//   { id: 3, name: "1+ year" },
//   { id: 4, name: "2+ years" },
//   { id: 5, name: "3+ years" },
//   { id: 6, name: "4+ years" },
//   { id: 7, name: "5+ years" },
//   { id: 8, name: "6 - 10+ years" },
//   { id: 9, name: "11 - 20+ years" },
// ];

// export default function Careers() {
//   const [activeTab, setActiveTab] = useState(0);
//   const [fileName, setFileName] = useState("No file chosen");
//   const [selected, setSelected] = useState(inquiries[0]);
//   const [selectedExp, setSelectedExp] = useState(experience[0]);
//   const [expQuery, setExpQuery] = useState("");
//   const [query, setQuery] = useState("");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [resumeFile, setResumeFile] = useState(null);

//   const filtered =
//     query === ""
//       ? inquiries
//       : inquiries.filter((item) =>
//           item.name.toLowerCase().includes(query.toLowerCase()),
//         );

//   const filteredExperience =
//     expQuery === ""
//       ? experience
//       : experience.filter((item) =>
//           item.name.toLowerCase().includes(expQuery.toLowerCase()),
//         );

//   // File change handler
//   const handleFileChange = (e) => {
//     if (e.target.files.length > 0) {
//       setResumeFile(e.target.files[0]);
//       setFileName(e.target.files[0].name);
//     } else {
//       setResumeFile(null);
//       setFileName("No file chosen");
//     }
//   };

//   // Form submit handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (
//       !name ||
//       !email ||
//       !phone ||
//       !selected?.name ||
//       !selectedExp?.name ||
//       !resumeFile
//     ) {
//       toast.error("Please fill all fields and upload a resume.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("email_id", email);
//     formData.append("phone_number", phone);
//     formData.append("applying_for_role", selected.name);
//     formData.append("experience", selectedExp.name);
//     formData.append("resume", resumeFile);

//     const loadingToast = toast.loading("Submitting your application...");

//     try {
//       const response = await sendCareersData(formData);
//       toast.success(response.data.message || "Application submitted!", {
//         id: loadingToast,
//       });

//       // Reset form
//       setName("");
//       setEmail("");
//       setPhone("");
//       setSelected(inquiries[0]);
//       setResumeFile(null);
//       setFileName("No file chosen");
//     } catch (error) {
//       console.error("Error submitting career form:", error);
//       toast.error(
//         error?.response?.data?.message || "Failed to submit application",
//         { id: loadingToast },
//       );
//     }
//   };

//   return (
//     <div>
//       <SEO
//         title="Careers at Vebsigns Technologies | Join Our Innovative IT Team"
//         description="Explore career opportunities at Vebsigns Technologies. Join our team of talented developers, designers, and IT professionals shaping the future of web development, AI, IoT, and automation."
//         keywords="Vebsigns Careers, jobs at Vebsigns, IT jobs India, web development careers, AI jobs, IoT careers, software development jobs, automation careers"
//         canonical="https://vebsigns.com/careers"
//       />

//       <Header />
//       <section className="bg-[#0A0025] text-white py-20 px-4 sm:px-6 mt-24">
//         <div className="max-w-7xl mx-auto">
//           <TabGroup selectedIndex={activeTab} onChange={setActiveTab}>
//             {/* Tabs */}

//             {/* Panels */}
//             <TabPanels>
//               {developerTabs.map((tab) => (
//                 <TabPanel key={tab.name}>
//                   {/* Top Section */}
//                   <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 md:gap-12">
//                     {/* Left Content */}
//                     <div className="max-w-lg text-center md:m-14 md:text-left">
//                       <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-snug">
//                         {tab.title}
//                       </h2>
//                       <p className="text-base sm:text-lg text-gray-300 mt-4 sm:mt-6">
//                         {tab.description}
//                       </p>
//                       <button
//                         onClick={() => {
//                           document
//                             .getElementById("career-form")
//                             ?.scrollIntoView({ behavior: "smooth" });
//                         }}
//                         className="mt-6 sm:mt-8 px-5 sm:px-6 py-2.5 sm:py-3 rounded-md bg-gradient-to-r from-teal-400 to-sky-400 text-black font-semibold shadow-lg hover:opacity-90 transition"
//                       >
//                         Get Started
//                       </button>
//                     </div>

//                     {/* Right Illustration */}
//                     <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md mb-10 sm:mb-0">
//                       <img
//                         src={tab.image}
//                         alt={tab.name}
//                         className="w-full rounded-lg object-contain"
//                       />
//                     </div>
//                   </div>
//                   {/* Tabs */}
//                   <TabList className="flex flex-wrap gap-3 justify-center mb-10 sm:mb-12">
//                     {developerTabs.map((tab) => (
//                       <Tab as={Fragment} key={tab.name}>
//                         {({ selected }) => (
//                           <button
//                             className={classNames(
//                               "px-3 sm:px-6 py-2 text-sm sm:text-base font-medium rounded-full transition-all duration-300",
//                               selected
//                                 ? "bg-teal-500 text-white shadow-md"
//                                 : "bg-gray-800 text-gray-300 hover:bg-gray-700",
//                             )}
//                           >
//                             {tab.name}
//                           </button>
//                         )}
//                       </Tab>
//                     ))}
//                   </TabList>
//                   {/* Why Choose Section */}
//                   {tab.features && (
//                     <div className="mt-16 sm:mt-20">
//                       <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">
//                         Why Choose {tab.name.split(" ")[0]}?
//                       </h3>
//                       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
//                         {tab.features.map((feature, i) => (
//                           <div
//                             key={i}
//                             className="bg-white text-gray-900 rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition"
//                           >
//                             <img
//                               src={feature.image}
//                               alt={feature.title}
//                               className="w-30 h-30 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-30 lg:h-30 mx-auto mb-4 sm:mb-6 object-contain"
//                             />

//                             <h4 className="text-lg sm:text-xl font-bold text-center">
//                               {feature.title}
//                             </h4>
//                             <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 text-center">
//                               {feature.description}
//                             </p>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </TabPanel>
//               ))}
//             </TabPanels>
//           </TabGroup>
//         </div>
//       </section>

//       {/* <WhyChooseVebsigns /> */}
//       <WhyChooseVebsigns benefits={developerTabs[activeTab].benefits} />

//       <section className="py-20 bg-gradient-to-r from-[#122D4D] via-[#15042E] via-[#241032] to-[#15042E] text-white">
//         <div className="max-w-3xl mx-auto px-6">
//           {/* Heading */}
//           <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
//             Apply Now
//           </h2>

//           {/* Form */}
//           <form
//             id="career-form"
//             className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg space-y-6"
//           >
//             {/* Name */}
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Full Name
//               </label>
//               <input
//                 type="text"
//                 placeholder="Enter your name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               />
//             </div>

//             {/* Phone */}
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Phone Number
//               </label>
//               <input
//                 type="tel"
//                 placeholder="Enter your phone number"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
//               />
//             </div>

//             {/* Dropdown */}
//             <Field className="w-full">
//               <Label className="block text-sm sm:text-base font-medium text-white mb-1">
//                 Which role are you applying for?
//               </Label>

//               <Combobox
//                 value={selected}
//                 onChange={setSelected}
//                 onClose={() => setQuery("")}
//               >
//                 <div className="relative">
//                   <ComboboxInput
//                     className={clsx(
//                       "w-full rounded-lg  bg-white/20  placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 px-4 py-2 text-sm sm:text-base text-gray-300",
//                       "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
//                     )}
//                     displayValue={(item) => item?.name}
//                     onChange={(event) => setQuery(event.target.value)}
//                     placeholder="Please select"
//                   />
//                   <ComboboxButton className="group absolute inset-y-0 right-0 px-3 flex items-center">
//                     <ChevronDownIcon className="h-5 w-5 text-white group-data-hover:text-gray-700" />
//                   </ComboboxButton>
//                 </div>

//                 <ComboboxOptions
//                   anchor="bottom"
//                   transition
//                   className={clsx(
//                     "w-(--input-width) rounded-lg border border-gray-200 bg-white shadow-lg mt-2 p-1",
//                     "transition duration-100 ease-in data-leave:data-closed:opacity-0 empty:invisible",
//                   )}
//                 >
//                   {filtered.map((item) => (
//                     <ComboboxOption
//                       key={item.id}
//                       value={item}
//                       className={({ active }) =>
//                         `cursor-pointer select-none relative py-2 pl-10 pr-4 ${
//                           active ? "bg-blue-100 text-blue-900" : "text-gray-900"
//                         }`
//                       }
//                     >
//                       {({ selected }) => (
//                         <>
//                           <span
//                             className={`block truncate ${
//                               selected ? "font-medium" : "font-normal"
//                             }`}
//                           >
//                             {item.name}
//                           </span>
//                           {selected && (
//                             <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
//                               <CheckIcon className="h-5 w-5" />
//                             </span>
//                           )}
//                         </>
//                       )}
//                     </ComboboxOption>
//                   ))}
//                 </ComboboxOptions>
//               </Combobox>
//             </Field>

//             <Field className="w-full">
//               <Label className="block text-sm sm:text-base font-medium text-white mb-1">
//                 Previous work experience
//               </Label>

//               <Combobox
//                 value={selectedExp}
//                 onChange={setSelectedExp}
//                 onClose={() => setExpQuery("")}
//               >
//                 <div className="relative">
//                   <ComboboxInput
//                     className={clsx(
//                       "w-full rounded-lg  bg-white/20  placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 px-4 py-2 text-sm sm:text-base text-gray-300",
//                       "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
//                     )}
//                     displayValue={(item) => item?.name}
//                     onChange={(event) => setExpQuery(event.target.value)}
//                     placeholder="Please select"
//                   />
//                   <ComboboxButton className="group absolute inset-y-0 right-0 px-3 flex items-center">
//                     <ChevronDownIcon className="h-5 w-5 text-white group-data-hover:text-gray-700" />
//                   </ComboboxButton>
//                 </div>

//                 <ComboboxOptions
//                   anchor="bottom"
//                   transition
//                   className={clsx(
//                     "w-(--input-width) rounded-lg border border-gray-200 bg-white shadow-lg mt-2 p-1",
//                     "transition duration-100 ease-in data-leave:data-closed:opacity-0 empty:invisible",
//                   )}
//                 >
//                   {filteredExperience.map((item) => (
//                     <ComboboxOption
//                       key={item.id}
//                       value={item}
//                       className={({ active }) =>
//                         `cursor-pointer select-none relative py-2 pl-10 pr-4 ${
//                           active ? "bg-blue-100 text-blue-900" : "text-gray-900"
//                         }`
//                       }
//                     >
//                       {({ selected }) => (
//                         <>
//                           <span
//                             className={`block truncate ${
//                               selected ? "font-medium" : "font-normal"
//                             }`}
//                           >
//                             {item.name}
//                           </span>
//                           {selected && (
//                             <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
//                               <CheckIcon className="h-5 w-5" />
//                             </span>
//                           )}
//                         </>
//                       )}
//                     </ComboboxOption>
//                   ))}
//                 </ComboboxOptions>
//               </Combobox>
//             </Field>

//             {/* Upload CV */}
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Upload CV / Resume
//               </label>
//               <div className="flex items-center gap-4">
//                 <label className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl cursor-pointer transition">
//                   Choose File
//                   <input
//                     type="file"
//                     className="hidden"
//                     onChange={handleFileChange}
//                   />
//                 </label>
//                 <span className="text-sm text-gray-300 truncate">
//                   {fileName}
//                 </span>
//               </div>
//             </div>

//             {/* Submit */}
//             <button
//               type="submit"
//               onClick={handleSubmit} // bind API call here
//               className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 transition text-white font-semibold"
//             >
//               Submit Application
//             </button>
//           </form>
//         </div>
//       </section>
//       <Footer />
//     </div>
//   );
// }


import Footer from "../../Components/Footer";
import Header from "../../Components/Header";

import {
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
  Field,
  Label,
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";

import { Fragment, useState } from "react";
import { developerTabs } from "./developerTabs";
import WhyChooseVebsigns from "./WhyChooseVebsigns";

import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";

import { sendCareersData } from "../../api/api";
import toast from "react-hot-toast";
import SEO from "../../Components/SEO";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const inquiries = [
  { id: 1, name: "Flutter App Developer" },
  { id: 2, name: "Android Developer" },
  { id: 3, name: "iOS Developer" },
  { id: 4, name: "PHP Developer" },
  { id: 5, name: "Java Developer" },
  { id: 6, name: "Python Developer" },
  { id: 7, name: "ReactJS Developer" },
  { id: 8, name: "NodeJS Developer" },
  { id: 9, name: "NextJS Developer" },
  { id: 10, name: "AngularJS Developer" },
  { id: 11, name: "QA Engineer" },
  { id: 12, name: "UI/UX Designer" },
  { id: 13, name: "Business Development Executives" },
  { id: 14, name: "CMO" },
  { id: 15, name: "Business Development Manager" },
];

const experience = [
  { id: 1, name: "Fresher" },
  { id: 2, name: "Less Than 1 Year" },
  { id: 3, name: "1+ year" },
  { id: 4, name: "2+ years" },
  { id: 5, name: "3+ years" },
  { id: 6, name: "4+ years" },
  { id: 7, name: "5+ years" },
  { id: 8, name: "6 - 10+ years" },
  { id: 9, name: "11 - 20+ years" },
];

export default function Careers() {
  const [activeTab, setActiveTab] = useState(0);

  const [fileName, setFileName] = useState("No file chosen");
  const [resumeFile, setResumeFile] = useState(null);

  // Start with null so "Please select" is actually displayed.
  const [selected, setSelected] = useState(null);
  const [selectedExp, setSelectedExp] = useState(null);

  const [query, setQuery] = useState("");
  const [expQuery, setExpQuery] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // =========================================================
  // FILTER ROLE OPTIONS
  // =========================================================
  const filtered =
    query === ""
      ? inquiries
      : inquiries.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase()),
        );

  // =========================================================
  // FILTER EXPERIENCE OPTIONS
  // =========================================================
  const filteredExperience =
    expQuery === ""
      ? experience
      : experience.filter((item) =>
          item.name.toLowerCase().includes(expQuery.toLowerCase()),
        );

  // =========================================================
  // NAME CHANGE
  // =========================================================
  const handleNameChange = (e) => {
    const value = e.target.value;

    if (/^[A-Za-z\s]*$/.test(value)) {
      setName(value);
    }
  };

  // =========================================================
  // EMAIL CHANGE
  // =========================================================
  const handleEmailChange = (e) => {
    const value = e.target.value;

    if (/^[A-Za-z0-9._%+-@]*$/.test(value)) {
      setEmail(value);
    }
  };

  // =========================================================
  // EMAIL VALIDATION
  // =========================================================
  const isValidEmail = (emailValue) => {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
      emailValue,
    );
  };

  // =========================================================
  // PHONE CHANGE
  // =========================================================
  const handlePhoneChange = (e) => {
    const value = e.target.value;

    if (/^\d{0,10}$/.test(value)) {
      setPhone(value);
    }
  };

  // =========================================================
  // FILE CHANGE
  // =========================================================
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      setResumeFile(null);
      setFileName("No file chosen");
      return;
    }

    setResumeFile(file);
    setFileName(file.name);
  };

  // =========================================================
  // FORM SUBMIT
  // =========================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ---------------------------------------------------------
    // NAME VALIDATION
    // ---------------------------------------------------------
    const trimmedName = name.trim();

    if (!trimmedName) {
      toast.error("Please enter your full name.");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(trimmedName)) {
      toast.error(
        "Full name should contain only letters and spaces.",
      );
      return;
    }

    // ---------------------------------------------------------
    // EMAIL VALIDATION
    // ---------------------------------------------------------
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error("Please enter your email address.");
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // ---------------------------------------------------------
    // PHONE VALIDATION
    // ---------------------------------------------------------
    if (!phone) {
      toast.error("Please enter your phone number.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      toast.error("Phone number must contain exactly 10 digits.");
      return;
    }

    // ---------------------------------------------------------
    // ROLE VALIDATION
    // ---------------------------------------------------------
    if (!selected?.name) {
      toast.error("Please select the role you are applying for.");
      return;
    }

    // ---------------------------------------------------------
    // EXPERIENCE VALIDATION
    // ---------------------------------------------------------
    if (!selectedExp?.name) {
      toast.error("Please select your previous work experience.");
      return;
    }

    // ---------------------------------------------------------
    // RESUME VALIDATION
    // ---------------------------------------------------------
    if (!resumeFile) {
      toast.error("Please upload your resume.");
      return;
    }

    // ---------------------------------------------------------
    // RESUME TYPE VALIDATION
    // ---------------------------------------------------------
    const allowedExtensions = [".pdf", ".doc", ".docx"];

    const resumeName = resumeFile.name.toLowerCase();

    const isAllowedResume = allowedExtensions.some((extension) =>
      resumeName.endsWith(extension),
    );

    if (!isAllowedResume) {
      toast.error("Please upload a PDF, DOC, or DOCX file.");
      return;
    }

    // ---------------------------------------------------------
    // CREATE FORM DATA
    // ---------------------------------------------------------
    const formData = new FormData();

    formData.append("name", trimmedName);
    formData.append("email_id", trimmedEmail);
    formData.append("phone_number", phone);
    formData.append("applying_for_role", selected.name);
    formData.append("experience", selectedExp.name);
    formData.append("resume", resumeFile);

    // ---------------------------------------------------------
    // LOADING TOAST
    // ---------------------------------------------------------
    const loadingToast = toast.loading(
      "Submitting your application...",
    );

    try {
      const response = await sendCareersData(formData);

      toast.success(
        response?.data?.message ||
          "Application submitted successfully!",
        {
          id: loadingToast,
        },
      );

      // -------------------------------------------------------
      // RESET FORM
      // -------------------------------------------------------
      setName("");
      setEmail("");
      setPhone("");

      setSelected(null);
      setSelectedExp(null);

      setResumeFile(null);
      setFileName("No file chosen");

      setQuery("");
      setExpQuery("");

      // Reset actual file input
      const fileInput = document.getElementById("resume-upload");

      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error("Error submitting career form:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to submit application. Please try again.",
        {
          id: loadingToast,
        },
      );
    }
  };

  // =========================================================
  // ACTIVE TAB DATA
  // =========================================================
  const activeTabData =
    developerTabs?.[activeTab] || developerTabs?.[0];

  return (
    <div className="min-h-screen">
      {/* =====================================================
          SEO
      ===================================================== */}
      <SEO
        title="Careers at Vebsigns Technologies | Join Our Innovative IT Team"
        description="Explore career opportunities at Vebsigns Technologies. Join our team of talented developers, designers, and IT professionals shaping the future of web development, AI, IoT, and automation."
        keywords="Vebsigns Careers, jobs at Vebsigns, IT jobs India, web development careers, AI jobs, IoT careers, software development jobs, automation careers"
        canonical="https://vebsigns.com/careers"
      />

      {/* =====================================================
          HEADER
      ===================================================== */}
      <Header />

      {/* =====================================================
          CAREER HERO SECTION
      ===================================================== */}
      <section className="bg-[#0A0025] text-white py-20 px-4 sm:px-6 mt-24">
        <div className="max-w-7xl mx-auto">
          <TabGroup
            selectedIndex={activeTab}
            onChange={setActiveTab}
          >
            <TabPanels>
              {developerTabs.map((tab) => (
                <TabPanel key={tab.name}>
                  {/* =================================================
                      TOP SECTION
                  ================================================= */}
                  <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 md:gap-12">
                    {/* LEFT CONTENT */}
                    <div className="max-w-lg text-center md:m-14 md:text-left">
                      <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-snug">
                        {tab.title}
                      </h2>

                      <p className="text-base sm:text-lg text-gray-300 mt-4 sm:mt-6">
                        {tab.description}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          document
                            .getElementById("career-form")
                            ?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                        }}
                        className="mt-6 sm:mt-8 px-5 sm:px-6 py-2.5 sm:py-3 rounded-md bg-gradient-to-r from-teal-400 to-sky-400 text-black font-semibold shadow-lg hover:opacity-90 transition"
                      >
                        Get Started
                      </button>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md mb-10 sm:mb-0">
                      <img
                        src={tab.image}
                        alt={tab.name}
                        className="w-full rounded-lg object-contain"
                      />
                    </div>
                  </div>

                  {/* =================================================
                      DEVELOPER TABS
                  ================================================= */}
                  <TabList className="flex flex-wrap gap-3 justify-center mb-10 sm:mb-12">
                    {developerTabs.map((tabItem) => (
                      <Tab
                        as={Fragment}
                        key={tabItem.name}
                      >
                        {({ selected: isSelected }) => (
                          <button
                            type="button"
                            className={classNames(
                              "px-3 sm:px-6 py-2 text-sm sm:text-base font-medium rounded-full transition-all duration-300",
                              isSelected
                                ? "bg-teal-500 text-white shadow-md"
                                : "bg-gray-800 text-gray-300 hover:bg-gray-700",
                            )}
                          >
                            {tabItem.name}
                          </button>
                        )}
                      </Tab>
                    ))}
                  </TabList>

                  {/* =================================================
                      WHY CHOOSE SECTION
                  ================================================= */}
                  {tab.features && (
                    <div className="mt-16 sm:mt-20">
                      <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">
                        Why Choose{" "}
                        {tab.name.split(" ")[0]}?
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                        {tab.features.map(
                          (feature, index) => (
                            <div
                              key={`${feature.title}-${index}`}
                              className="bg-white text-gray-900 rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition"
                            >
                              <img
                                src={feature.image}
                                alt={feature.title}
                                className="w-30 h-30 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-30 lg:h-30 mx-auto mb-4 sm:mb-6 object-contain"
                              />

                              <h4 className="text-lg sm:text-xl font-bold text-center">
                                {feature.title}
                              </h4>

                              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 text-center">
                                {feature.description}
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </TabPanel>
              ))}
            </TabPanels>
          </TabGroup>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE VEBSIGNS
      ===================================================== */}
      <WhyChooseVebsigns
        benefits={activeTabData?.benefits || []}
      />

      {/* =====================================================
          APPLICATION FORM
      ===================================================== */}
      <section className="py-20 bg-gradient-to-r from-[#122D4D] via-[#15042E] via-[#241032] to-[#15042E] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          {/* HEADING */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Apply Now
          </h2>

          {/* =================================================
              FORM
          ================================================= */}
          <form
            id="career-form"
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-md p-5 sm:p-8 md:p-10 rounded-2xl shadow-lg"
          >

            {/* =================================================
                FORM GRID
            ================================================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

              {/* =================================================
                  FULL NAME
              ================================================= */}
              <div>
                <label
                  htmlFor="career-name"
                  className="block text-sm font-medium mb-2"
                >
                  Full Name
                </label>

                <input
                  id="career-name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={handleNameChange}
                  maxLength={100}
                  autoComplete="name"
                  className="w-full h-12 px-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>

              {/* =================================================
                  EMAIL
              ================================================= */}
              <div>
                <label
                  htmlFor="career-email"
                  className="block text-sm font-medium mb-2"
                >
                  Email Address
                </label>

                <input
                  id="career-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={handleEmailChange}
                  maxLength={100}
                  autoComplete="email"
                  className="w-full h-12 px-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>

              {/* =================================================
                  PHONE
              ================================================= */}
              <div>
                <label
                  htmlFor="career-phone"
                  className="block text-sm font-medium mb-2"
                >
                  Phone Number
                </label>

                <input
                  id="career-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={handlePhoneChange}
                  maxLength={10}
                  inputMode="numeric"
                  autoComplete="tel"
                  className="w-full h-12 px-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>

              {/* =================================================
                  ROLE DROPDOWN
              ================================================= */}
              <Field className="w-full">
                <Label className="block text-sm font-medium text-white mb-2">
                  Which role are you applying for?
                </Label>

                <Combobox
                  value={selected}
                  onChange={setSelected}
                  onClose={() => setQuery("")}
                >
                  <div className="relative">
                    <ComboboxInput
                      className={clsx(
                        "w-full h-12 rounded-xl bg-white/20 placeholder-gray-300 px-4 pr-10 text-sm sm:text-base text-white border border-white/10",
                        "focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent",
                      )}
                      displayValue={(item) =>
                        item?.name || ""
                      }
                      onChange={(event) =>
                        setQuery(event.target.value)
                      }
                      placeholder="Please select"
                    />

                    <ComboboxButton className="group absolute inset-y-0 right-0 px-3 flex items-center">
                      <ChevronDownIcon className="h-5 w-5 text-white group-data-hover:text-gray-300" />
                    </ComboboxButton>
                  </div>

                  <ComboboxOptions
                    anchor="bottom"
                    transition
                    className={clsx(
                      "w-(--input-width) rounded-xl border border-gray-200 bg-white shadow-xl mt-2 p-1 z-50",
                      "transition duration-100 ease-in data-leave:data-closed:opacity-0 empty:invisible",
                    )}
                  >
                    {filtered.length > 0 ? (
                      filtered.map((item) => (
                        <ComboboxOption
                          key={item.id}
                          value={item}
                          className={({ active }) =>
                            `cursor-pointer select-none relative py-2.5 pl-10 pr-4 rounded-lg ${
                              active
                                ? "bg-blue-100 text-blue-900"
                                : "text-gray-900"
                            }`
                          }
                        >
                          {({ selected: isSelected }) => (
                            <>
                              <span
                                className={`block truncate ${
                                  isSelected
                                    ? "font-medium"
                                    : "font-normal"
                                }`}
                              >
                                {item.name}
                              </span>

                              {isSelected && (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                                  <CheckIcon className="h-5 w-5" />
                                </span>
                              )}
                            </>
                          )}
                        </ComboboxOption>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-sm text-gray-500">
                        No roles found.
                      </div>
                    )}
                  </ComboboxOptions>
                </Combobox>
              </Field>

              {/* =================================================
                  EXPERIENCE
              ================================================= */}
              <Field className="w-full">
                <Label className="block text-sm font-medium text-white mb-2">
                  Previous work experience
                </Label>

                <Combobox
                  value={selectedExp}
                  onChange={setSelectedExp}
                  onClose={() => setExpQuery("")}
                >
                  <div className="relative">
                    <ComboboxInput
                      className={clsx(
                        "w-full h-12 rounded-xl bg-white/20 placeholder-gray-300 px-4 pr-10 text-sm sm:text-base text-white border border-white/10",
                        "focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent",
                      )}
                      displayValue={(item) =>
                        item?.name || ""
                      }
                      onChange={(event) =>
                        setExpQuery(event.target.value)
                      }
                      placeholder="Please select"
                    />

                    <ComboboxButton className="group absolute inset-y-0 right-0 px-3 flex items-center">
                      <ChevronDownIcon className="h-5 w-5 text-white group-data-hover:text-gray-300" />
                    </ComboboxButton>
                  </div>

                  <ComboboxOptions
                    anchor="bottom"
                    transition
                    className={clsx(
                      "w-(--input-width) rounded-xl border border-gray-200 bg-white shadow-xl mt-2 p-1 z-50",
                      "transition duration-100 ease-in data-leave:data-closed:opacity-0 empty:invisible",
                    )}
                  >
                    {filteredExperience.length > 0 ? (
                      filteredExperience.map((item) => (
                        <ComboboxOption
                          key={item.id}
                          value={item}
                          className={({ active }) =>
                            `cursor-pointer select-none relative py-2.5 pl-10 pr-4 rounded-lg ${
                              active
                                ? "bg-blue-100 text-blue-900"
                                : "text-gray-900"
                            }`
                          }
                        >
                          {({ selected: isSelected }) => (
                            <>
                              <span
                                className={`block truncate ${
                                  isSelected
                                    ? "font-medium"
                                    : "font-normal"
                                }`}
                              >
                                {item.name}
                              </span>

                              {isSelected && (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                                  <CheckIcon className="h-5 w-5" />
                                </span>
                              )}
                            </>
                          )}
                        </ComboboxOption>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-sm text-gray-500">
                        No experience options found.
                      </div>
                    )}
                  </ComboboxOptions>
                </Combobox>
              </Field>

              {/* =================================================
                  RESUME UPLOAD
                  This occupies the right side of the experience
                  row on desktop.
              ================================================= */}
              <div className="w-full">
                <label
                  htmlFor="resume-upload"
                  className="block text-sm font-medium mb-2"
                >
                  Upload CV / Resume
                </label>

                <div className="h-12 flex items-center gap-3">
                  <label
                    htmlFor="resume-upload"
                    className="inline-flex h-12 items-center px-5 sm:px-6 bg-pink-600 hover:bg-pink-700 text-white rounded-xl cursor-pointer transition whitespace-nowrap"
                  >
                    Choose File

                    <input
                      id="resume-upload"
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                    />
                  </label>

                  <span className="text-sm text-gray-300 truncate">
                    {fileName}
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Accepted formats: PDF, DOC, DOCX
                </p>
              </div>

              {/* =================================================
                  SUBMIT BUTTON
                  FULL WIDTH
              ================================================= */}
              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition text-white font-semibold shadow-lg"
                >
                  Submit Application
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}
      <Footer />
    </div>
  );
}