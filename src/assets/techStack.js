import { FaCode, FaDatabase, FaServer } from "react-icons/fa";
import {
  SiBootstrap, SiCloudinary, SiCss, SiExpress, SiFramer, SiGit, SiGithub, SiGooglegemini, SiHtml5,
  SiJavascript, SiJsonwebtokens, SiMongodb, SiMongoose, SiMysql, SiNodedotjs, SiNpm, SiPostman,
  SiReact, SiRender, SiTailwindcss, SiVercel,
} from "react-icons/si";

export const categories = ["All", "Languages", "Frontend", "Backend", "Databases", "Cloud & Tools"];

const entries = [
  ["JavaScript", "Languages", SiJavascript, "#f2cf49", "Programming interactive interfaces and Node.js services."],
  ["Java", "Languages", FaCode, "#ff825a", "Practicing object-oriented programming and data structures."],
  ["HTML5", "Frontend", SiHtml5, "#fb744d", "Structuring accessible pages with semantic markup."],
  ["CSS", "Frontend", SiCss, "#8176ff", "Designing responsive layouts and interactions."],
  ["React", "Frontend", SiReact, "#61dafb", "Building reusable interfaces for full-stack applications."],
  ["SQL", "Languages", FaDatabase, "#70aaff", "Querying and working with relational data."],
  ["Bootstrap", "Frontend", SiBootstrap, "#a883ff", "Using responsive layout and interface components."],
  ["Tailwind CSS", "Frontend", SiTailwindcss, "#38d6ed", "Styling flexible layouts with utility classes."],
  ["Node.js", "Backend", SiNodedotjs, "#8bd16b", "Running JavaScript services and handling application logic."],
  ["Express", "Backend", SiExpress, "#b8bdc7", "Building API routes and request middleware."],
  ["MySQL", "Databases", SiMysql, "#67b5e8", "Managing structured data in relational databases."],
  ["MongoDB", "Databases", SiMongodb, "#50d987", "Storing application data in document collections."],
  ["Git", "Cloud & Tools", SiGit, "#ff835e", "Tracking changes and collaborating through version control."],
  ["GitHub", "Cloud & Tools", SiGithub, "#bfb9f4", "Publishing projects and collaborating on repositories."],
  ["Motion", "Frontend", SiFramer, "#ed78cc", "Animating interface states with Framer Motion."],
  ["REST API", "Backend", FaServer, "#72bdf4", "Connecting interfaces and services through HTTP endpoints."],
  ["Mongoose", "Databases", SiMongoose, "#fe8383", "Modeling MongoDB collections in Node.js."],
  ["Cloudinary", "Cloud & Tools", SiCloudinary, "#829cff", "Storing and delivering images in web applications."],
  ["Vercel", "Cloud & Tools", SiVercel, "#d9e5fb", "Deploying frontends and preview builds."],
  ["Render", "Cloud & Tools", SiRender, "#67e3c2", "Hosting full-stack applications and backend services."],
  ["JWT", "Backend", SiJsonwebtokens, "#ee84bb", "Implementing token-based authentication."],
  ["Gemini API", "Cloud & Tools", SiGooglegemini, "#80a5ff", "Generating images from prompts in the thumbnail app."],
  ["Postman", "Cloud & Tools", SiPostman, "#fa935d", "Testing API requests and responses during development."],
  ["npm", "Cloud & Tools", SiNpm, "#f66f77", "Managing dependencies and development scripts."],
];

const shortcuts = "123456QWERTYASDFGHZXCVBN";

export const techStack = entries.map(([name, category, icon, color, description], index) => ({
  name, category, icon, color, description, shortcut: shortcuts[index],
}));
