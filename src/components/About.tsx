import "./About.css";
import type { AboutContent } from "../types";

type AboutProps = AboutContent;

function About({ heading, bio, skillGroups }: AboutProps) {
  return (
    <section className="about" id="about">
      <h2 className="about__heading">{heading}</h2>

      <div className="about__body">
        <p className="about__bio">{bio}</p>

        <dl className="about__skills">
          {skillGroups.map((skillGroup) => (
            <div key={skillGroup.group} className="about__group">
              <dt className="about__group-name">{skillGroup.group}</dt>
              <dd className="about__group-items">
                <ul className="about__chips">
                  {skillGroup.items.map((item) => (
                    <li key={item} className="about__chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
