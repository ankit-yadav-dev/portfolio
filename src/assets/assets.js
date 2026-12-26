import { FaCode, FaLaptopCode, FaLightbulb, FaPaintBrush, FaRocket, FaUsers } from "react-icons/fa";
import profileImage from "./profile1.jpeg";
import thumbnailImage from "./project1-preview.jpg";
import eventoraImage from "./project2-preview.jpg";
import hotelImage from "./project3-preview.jpg";
import zegoImage from "./project4-preview.jpg";

export { profileImage };

export const aboutInfo = [
  { icon: FaLightbulb, title: "Problem solving", description: "Turning practical problems into usable web applications." },
  { icon: FaPaintBrush, title: "User-focused design", description: "Creating responsive interfaces that work across screen sizes." },
  { icon: FaCode, title: "Clean code", description: "Writing code that is readable, reusable, and maintainable." },
  { icon: FaRocket, title: "Continuous learning", description: "Practicing data structures and exploring system design and AI tools." },
  { icon: FaLaptopCode, title: "Full-stack development", description: "Building applications with React, Node.js, Express, and MongoDB." },
  { icon: FaUsers, title: "Team collaboration", description: "Sharing ideas and working with developers on production websites." },
];

export const projects = [
  {
    title: "Eventora",
    category: "Event booking platform",
    description: "A full-stack application for discovering events, booking tickets, and managing bookings from a responsive web interface.",
    image: eventoraImage,
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "REST API", "OTP"],
    features: ["JWT authentication, OTP verification, and role-based access", "Event management, ticket booking, booking history, and user profiles"],
    demo: "https://eventora-client-5ant.onrender.com/",
    code: "https://github.com/ankit-clasker/Eventora",
  },
  {
    title: "AI Thumbnail Generator",
    category: "Generative AI tool",
    description: "A prompt-to-image application that uses Google Gemini to generate thumbnails and keeps past creations available in a personal history.",
    image: thumbnailImage,
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Cloudinary"],
    features: ["Prompt-based thumbnail generation through an Express API", "Cloudinary image storage and a MongoDB-backed thumbnail history"],
    demo: "https://thumblify-client-ivory.vercel.app/",
    code: "https://github.com/ankit-clasker/thumblify-fullstack",
  },
  {
    title: "INDIGO",
    category: "Featured project",
    description: "Project details are coming soon.",
  },
  {
    title: "Hotel Booking App",
    category: "Travel and hospitality",
    description: "A booking platform for exploring properties, managing listings, and sharing reviews. It supports authentication, image uploads, and interactive maps.",
    image: hotelImage,
    tech: ["React", "Node.js", "Express", "MongoDB", "Mapbox", "Cloudinary", "REST API"],
    demo: "https://wanderlust-project-mzyv.onrender.com/listings",
    code: "https://github.com/ankit-clasker/wanderlust-project",
  },
  {
    title: "Zego Voice & Video Chat App",
    category: "Real-time communication",
    description: "A responsive communication app that lets users make real-time voice and video calls.",
    image: zegoImage,
    tech: ["React", "JavaScript", "ZEGOCLOUD SDK", "WebRTC", "CSS"],
    demo: "https://ankit-clasker.github.io/Zego-voicecall/",
    code: "https://github.com/ankit-clasker/Zego-voicecall",
  },
];

export const studyData = [
  { role: "RR Institute of Modern Technology", company: "B.Tech in Information Technology", duration: "2022–2026", description: "CGPA: 7.6" },
  { role: "S M K Inter College Khoribari Deoria", company: "Intermediate in Science", duration: "2021–2022", description: "Percentage: 70.14%" },
  { role: "J D G S I C Dumari Bhatni Deoria", company: "High School", duration: "2020–2021", description: "Percentage: 78%" },
];
