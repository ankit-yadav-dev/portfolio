import { LuGraduationCap } from "react-icons/lu";
import { studyData } from "../assets/assets";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="educations" className="section timeline-section education-section" aria-labelledby="education-title">
      <Reveal>
        <h2 id="education-title" className="section-title">Education</h2>
        <div className="timeline">
          {studyData.map(({ role, company, duration, description }) => (
            <article key={role} className="panel timeline-card">
              <span className="timeline-marker"><LuGraduationCap aria-hidden="true" /></span>
              <div className="timeline-top">
                <div><h3>{company}</h3><p>{role}</p></div>
                <span className="timeline-meta">{duration}</span>
              </div>
              <p className="study-result">{description}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
