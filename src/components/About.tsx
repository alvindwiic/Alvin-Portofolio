import "./About.css";
import Reveal from "./Reveal";
import { techIconsFor } from "../icons";
import type { AboutContent } from "../types";

type AboutProps = AboutContent;

function About({ heading, bio, skillGroups }: AboutProps) {
  return (
    <section className="about" id="about">
      <Reveal>
        <h2 className="about__heading">{heading}</h2>
      </Reveal>

      <Reveal delay={120} className="about__body">
        <p className="about__bio">{bio}</p>

        <dl className="about__skills">
          {skillGroups.map((skillGroup) => (
            <div key={skillGroup.group} className="about__group">
              <dt className="about__group-name">{skillGroup.group}</dt>
              <dd className="about__group-items">
                <ul className="about__chips">
                  {skillGroup.items.map((item) => (
                    <li key={item} className="about__chip">
                      {techIconsFor(item).map((Icon, index) => (
                        <Icon key={index} aria-hidden="true" />
                      ))}
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

export default About;
