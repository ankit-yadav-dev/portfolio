import { LuArrowUp } from "react-icons/lu";
import { profile } from "../assets/profile";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <div className="social-row"><SocialLinks /></div>
      <a href="#home" className="back-top">Back to top <LuArrowUp /></a>
    </footer>
  );
}
