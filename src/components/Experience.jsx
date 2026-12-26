import { LuBriefcase, LuClock, LuMapPin } from "react-icons/lu";
import Reveal from "./Reveal";

const responsibilities = [
  "Developed and improved React components on live production websites.",
  "Integrated REST APIs into frontend applications.",
  "Resolved interface bugs and collaborated with the development team.",
];

export default function Experience() {
  return (
    <section id="experience" className="section timeline-section" aria-labelledby="experience-title">
      <Reveal>
        <h2 id="experience-title" className="section-title">Experience</h2>
        <div className="timeline">
          <article className="panel timeline-card">
            <span className="timeline-marker"><LuBriefcase aria-hidden="true" /></span>
            <div className="timeline-top">
              <div><h3>Software Development Intern</h3><p>CeDISI Partners LLP</p></div>
              <div className="timeline-meta"><span><LuClock /> 4 months</span><span><LuMapPin /> Delhi, India</span></div>
            </div>
            <ul className="responsibilities">{responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
            <ul className="tags">{["React", "JavaScript", "HTML", "CSS", "REST APIs"].map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
