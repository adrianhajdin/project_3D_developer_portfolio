import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  tesla,
  shopify,
  threejs,
} from "../assets";

import appwrite from "../assets/company/appwrite.png";
import ilotus from "../assets/company/ilotus.png";
import rjb from "../assets/company/rjb.png";

import estherHoward from "../assets/clients/esther howard.jpg";
import wadeWarren from "../assets/clients/mr-wade-warren.png";
import guyHawkins from "../assets/clients/mr-hawkins.png";
import marvinMcKinney from "../assets/clients/mr-marvin mckinney.png";
import floydMiles from "../assets/clients/mr-floyd-miles.png";
import albertFlores from "../assets/clients/Mr albert flore.png";

import aiVoiceChatAssistant from "../assets/projects/Ai-chat-assistant.webp";
import carePulse from "../assets/projects/carepulse.png";
import bezzie from "../assets/projects/crowdy.png";
import fitnessApp from "../assets/projects/fitness-app.webp";
import foodApp from "../assets/projects/Food-App-flutter.png";
import libraryManagement from "../assets/projects/library management platform.png";
import movieApp from "../assets/projects/movie-app.webp";
import rideHailingApp from "../assets/projects/ride hailing app.png";
import signalist from "../assets/projects/signalist.png";
import linkup from "../assets/projects/social-media-app.webp";
import washmasterPro from "../assets/projects/WashmasterPro.png";
import uaeRealEstate from "../assets/projects/xclusive-realtors.png";
import ycDirectory from "../assets/projects/yc directory.png";
import youtubeClone from "../assets/projects/youtube-clone.webp";

import hostingerLogo from "../assets/logos/company-logo-1.png";
import adidasLogo from "../assets/logos/company-logo-2.png";
import shopifyLogo from "../assets/logos/company-logo-3.png";
import microsoftLogo from "../assets/logos/company-logo-4.png";
import dockerLogo from "../assets/logos/company-logo-5.png";
import appwriteLogo from "../assets/logos/company-logo-6.png";
import adobeLogo from "../assets/logos/company-logo-7.png";
import vercelLogo from "../assets/logos/company-logo-8.png";
import nvidiaLogo from "../assets/logos/company-logo-9.png";
import linearLogo from "../assets/logos/company-logo-10.png";
import loomLogo from "../assets/logos/company-logo-11.png";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Lead Mobile App Developer",
    company_name: "I-Lotus Homes",
    icon: ilotus,
    iconBg: "#383E56",
    date: "2024 - Present",
    points: [
      "Built and continue to maintain the company's real estate mobile app from the ground up, supporting a smoother property discovery and sales experience.",
      "Lead, mentor, and coordinate a high-performing engineering team, encouraging collaborative and results-focused delivery.",
      "Partner with marketing and product stakeholders to maintain brand consistency and improve the end-to-end app experience.",
    ],
  },
  {
    title: "Lead Software Engineer",
    company_name: "RJB Xclusive",
    icon: rjb,
    iconBg: "#E6DEDD",
    date: "2019 - Present",
    points: [
      "Built and maintain the company's official website, real estate web app, logistics platform, laundry mobile app, and portfolio from the ground up.",
      "Collaborate with UI/UX designers to deliver intuitive, responsive experiences across web and mobile.",
      "Guide technical decisions and delivery across product work, balancing maintainability, usability, and business needs.",
    ],
  },
  {
    title: "Freelance Shopify Developer",
    company_name: "Independent",
    icon: shopify,
    iconBg: "#383E56",
    date: "Freelance - Present",
    points: [
      "Help store owners build and customize Shopify storefronts around their brand, products, and customer journeys.",
      "Improve store performance, on-page SEO, and conversion-focused user experiences.",
      "Support migrations, ongoing maintenance, troubleshooting, and feature updates for Shopify stores.",
      "Continue to take on freelance Shopify work and provide ongoing support to store owners.",
    ],
  },
  {
    title: "Open-source Community Contributor",
    company_name: "Tesla - Vehicle Command",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Community contribution",
    points: [
      "Contribute to the open-source community around Tesla's Vehicle Command project, collaborating on shared developer tools and resources.",
      "Learn from and support community-led work around secure vehicle command workflows.",
    ],
  },
  {
    title: "Open-source Community Contributor",
    company_name: "Meta - React Native",
    icon: meta,
    iconBg: "#383E56",
    date: "Community contribution",
    points: [
      "Contribute to the React Native open-source ecosystem and its community of cross-platform developers.",
      "Share practical improvements and collaborate on resources that help developers build for iOS and Android.",
    ],
  },
  {
    title: "Open-source Community Contributor",
    company_name: "Docker - Compose",
    icon: docker,
    iconBg: "#E6DEDD",
    date: "Community contribution",
    points: [
      "Contribute to the Docker Compose community project and its shared tooling for defining multi-container applications.",
      "Support developer-focused improvements that make local development workflows clearer and easier to use.",
    ],
  },
  {
    title: "Open-source Community Contributor",
    company_name: "Appwrite",
    icon: appwrite,
    iconBg: "#383E56",
    date: "Community contribution",
    points: [
      "Contribute to the Appwrite open-source community and its developer-focused backend platform.",
      "Collaborate around resources and improvements that help teams build and ship applications with Appwrite.",
    ],
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Banji. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: estherHoward,
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Banji was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: wadeWarren,
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Banji was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Banji's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Banji is the ideal partner.",
    imgPath: guyHawkins,
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Banji was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: marvinMcKinney,
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Banji’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: floydMiles,
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Banji was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: albertFlores,
  },
];

const projects = [
  {
    name: "YC Directory",
    description:
      "A directory experience for discovering startups and exploring the people and ideas shaping the startup community.",
    tags: [
      { name: "Directory", color: "blue-text-gradient" },
      { name: "Startups", color: "green-text-gradient" },
    ],
    image: ycDirectory,
    project_link: "https://yc-directory.vercel.app/",
  },
  {
    name: "Library Management App",
    description:
      "A library management platform for organizing books and making everyday library workflows easier to manage.",
    tags: [
      { name: "Education", color: "blue-text-gradient" },
      { name: "Management", color: "green-text-gradient" },
    ],
    image: libraryManagement,
    project_link: "https://university-library-jsm.vercel.app/",
  },
  {
    name: "Ride Hailing App",
    description:
      "A ride-hailing app concept connecting riders with convenient on-demand transportation.",
    tags: [
      { name: "Mobility", color: "blue-text-gradient" },
      { name: "Mobile", color: "green-text-gradient" },
    ],
    image: rideHailingApp,
    project_link:
      "https://drive.google.com/drive/folders/1sySVShfdgG2Aem5X-fYV3TCtHENQEncp?usp=drive_link",
  },
  {
    name: "Bezzie",
    description:
      "A social product concept designed to help people connect and share experiences with their community.",
    tags: [
      { name: "Community", color: "blue-text-gradient" },
      { name: "Social", color: "green-text-gradient" },
    ],
    image: bezzie,
    project_link:
      "https://drive.google.com/drive/folders/1sySVShfdgG2Aem5X-fYV3TCtHENQEncp?usp=drive_link",
  },
  {
    name: "I-Lotus Homes",
    description:
      "A real estate experience supporting property discovery and the I-Lotus Homes digital presence.",
    tags: [
      { name: "Real Estate", color: "blue-text-gradient" },
      { name: "Mobile", color: "green-text-gradient" },
    ],
    image: ilotus,
    imageFit: "object-contain",
    project_link:
      "https://drive.google.com/drive/folders/1sySVShfdgG2Aem5X-fYV3TCtHENQEncp?usp=drive_link",
  },
  {
    name: "AI Voice Chat Assistant",
    description:
      "An AI-powered voice chat assistant built to make conversational interactions feel natural and accessible.",
    tags: [
      { name: "AI", color: "blue-text-gradient" },
      { name: "Voice", color: "green-text-gradient" },
    ],
    image: aiVoiceChatAssistant,
    project_link: "https://www.rjbworld.org/product/ai-voice-chat-assistant",
  },
  {
    name: "CarePulse",
    description:
      "A healthcare platform focused on streamlining patient care and essential clinic workflows.",
    tags: [
      { name: "Healthcare", color: "blue-text-gradient" },
      { name: "Web App", color: "green-text-gradient" },
    ],
    image: carePulse,
    project_link: "https://jsm-carepulse.vercel.app/",
  },
  {
    name: "Fitness App",
    description:
      "A fitness app experience designed to support workout planning and healthy routines.",
    tags: [
      { name: "Fitness", color: "blue-text-gradient" },
      { name: "Mobile", color: "green-text-gradient" },
    ],
    image: fitnessApp,
    project_link: "https://www.rjbworld.org/product/fitness-app",
  },
  {
    name: "Food Delivery App",
    description:
      "A food delivery experience that helps customers discover meals and place orders with ease.",
    tags: [
      { name: "Food", color: "blue-text-gradient" },
      { name: "Delivery", color: "green-text-gradient" },
    ],
    image: foodApp,
    project_link:
      "https://www.rjbworld.org/product/food-delivery-app-full-stack",
  },
  {
    name: "Movie App",
    description:
      "A movie discovery app for browsing titles and finding something to watch.",
    tags: [
      { name: "Entertainment", color: "blue-text-gradient" },
      { name: "Discovery", color: "green-text-gradient" },
    ],
    image: movieApp,
    project_link: "https://www.rjbworld.org/product/movie-app",
  },
  {
    name: "Signalist",
    description:
      "A stock tracking application for following market information and keeping an eye on investments.",
    tags: [
      { name: "Finance", color: "blue-text-gradient" },
      { name: "Dashboard", color: "green-text-gradient" },
    ],
    image: signalist,
    project_link: "https://signalist-stock-tracker-app.vercel.app/",
  },
  {
    name: "LinkUp Social Media App",
    description:
      "A social media platform for creating connections and sharing updates with a community.",
    tags: [
      { name: "Social", color: "blue-text-gradient" },
      { name: "Community", color: "green-text-gradient" },
    ],
    image: linkup,
    project_link: "https://www.rjbworld.org/product/linkup-social-media-app",
  },
  {
    name: "WashMaster Pro",
    description:
      "A laundry service platform that brings service discovery and order management online.",
    tags: [
      { name: "Services", color: "blue-text-gradient" },
      { name: "Web App", color: "green-text-gradient" },
    ],
    image: washmasterPro,
    project_link: "https://laundry.rjbworld.org/",
  },
  {
    name: "UAE Real Estate",
    description:
      "A property platform for exploring real estate opportunities across the UAE.",
    tags: [
      { name: "Real Estate", color: "blue-text-gradient" },
      { name: "Property", color: "green-text-gradient" },
    ],
    image: uaeRealEstate,
    project_link: "https://uaeproperties.vercel.app/",
  },
  {
    name: "YouTube Clone",
    description:
      "A video-sharing experience inspired by familiar video discovery and playback workflows.",
    tags: [
      { name: "Video", color: "blue-text-gradient" },
      { name: "Web App", color: "green-text-gradient" },
    ],
    image: youtubeClone,
    project_link: "https://www.rjbworld.org/product/mytube-youtube-clone",
  },
];
const logoIconsList = [
  {
    name: "Hostinger",
    imgPath: hostingerLogo,
  },
  {
    name: "Adidas",
    imgPath: adidasLogo,
  },
  {
    name: "Shopify",
    imgPath: shopifyLogo,
  },
  {
    name: "Microsoft",
    imgPath: microsoftLogo,
  },
  {
    name: "Docker",
    imgPath: dockerLogo,
  },
  {
    name: "Appwrite",
    imgPath: appwriteLogo,
  },
  {
    name: "Adobe",
    imgPath: adobeLogo,
  },
  {
    name: "Vercel",
    imgPath: vercelLogo,
  },
  {
    name: "NVIDIA",
    imgPath: nvidiaLogo,
  },
  {
    name: "Linear",
    imgPath: linearLogo,
  },
  {
    name: "Loom",
    imgPath: loomLogo,
  },
];

export { services, technologies, experiences, testimonials, projects, logoIconsList };
