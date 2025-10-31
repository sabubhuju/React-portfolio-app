import React from "react";
import "./styles/Section.scss";
import sabu2 from "./assets/sabu.jpg"; // make sure the image path is correct

const Section = () => {
  return (
    <div className="sections_container">
      <div className="section_img">
        <img src={sabu2} alt="Sabu Bhuju" />
      </div>
      <div className="section_content">
        <h1>Sabu Bhuju</h1>
        <p>
          Enthusiastic and tech-driven individual with a focus on web
          development and emerging technologies.
        </p>
        <p>Skilled in problem-solving, coding, and building innovative solutions.</p>
        <p>Seeking opportunities to contribute meaningfully to technology projects and grow as a professional.</p>
      </div>
    </div>
  );
};

export default Section;
