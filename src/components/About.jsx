import { LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { aboutInfo, profileImage } from "../assets/assets";
import { profile } from "../assets/profile";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <Reveal className="about-grid">
        <aside className="panel about-profile" aria-label="Profile">
          <div className="portrait-wrap">
            <img src={profileImage} alt={profile.name} className="portrait" loading="lazy" width="210" height="210" />
          </div>
          <h3>{profile.name}</h3>
          <p>Full-stack developer</p>
          <div className="profile-details">
            <a href={`mailto:${profile.email}`}><LuMail /> <span>{profile.email}</span></a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><LuPhone /> <span>{profile.phone}</span></a>
            <p><LuMapPin /> <span>{profile.location}</span></p>
          </div>
          <div className="social-row"><SocialLinks /></div>
        </aside>
        <article className="panel about-story">
          <h2 id="about-title">About Me</h2>
          <p>I’m a full-stack developer based in Delhi and a B.Tech graduate in Information Technology. I work with React, Node.js, Express, and MongoDB to build responsive web applications.</p>
          <p>As a software development intern at CeDISI Partners LLP, I worked on production websites, integrated APIs, and fixed interface issues. In my own projects I’ve built an event booking platform and a Gemini-powered thumbnail generator.</p>
          <h3>How I Work</h3>
          <div className="about-values">
            {aboutInfo.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <Icon aria-hidden="true" />
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </article>
      </Reveal>
    </section>
  );
}
