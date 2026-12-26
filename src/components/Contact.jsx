import { useState } from "react";
import { LuArrowUpRight, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { profile } from "../assets/profile";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  const [opened, setOpened] = useState(false);

  function openEmailDraft(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")}\nReply to: ${data.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <section id="contact" className="section wide-section contact-section" aria-labelledby="contact-title">
      <Reveal>
        <h2 className="section-title contact-title" id="contact-title">Let’s Work<br />Together</h2>
        <div className="contact-grid">
          <div className="panel contact-panel">
            <h3>Contact Form</h3>
            <p>Reach me at <a href={`mailto:${profile.email}`}>{profile.email}</a> or write a message below.</p>
            <form onSubmit={openEmailDraft}>
              <div className="contact-fields">
                <label>Full name<input name="name" placeholder="Your name" autoComplete="name" required maxLength={120} /></label>
                <label>Email address<input name="email" placeholder="you@example.com" type="email" autoComplete="email" required maxLength={254} /></label>
              </div>
              <label>Your message<textarea name="message" rows="5" placeholder="Tell me about your project" required maxLength={1500} /></label>
              <button className="button button-primary" type="submit">Open Email Draft <LuArrowUpRight /></button>
              {opened && <p className="form-status" role="status">Send the draft from your email app, or email me directly using the address above.</p>}
            </form>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><LuMail />{profile.email}</a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><LuPhone />{profile.phone}</a>
            <p><LuMapPin />{profile.location}</p>
            <div className="social-row"><SocialLinks /></div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
