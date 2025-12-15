import React from "react";
import "./About.css";
import about_img from "../../assets/Image (2).png";
// import play_icon from "../../assets/motion_play_icon.png";

const About = () => {
  return (
    <div className="about">
      <div className="about_left">
        <img src={about_img} alt="" className="about-img" />
        {/* <img src={play_icon} alt="" className="play-icon" onClick={()=>{setPlayState(true)}} /> */}
      </div>
      <div className="about_right">
        <h5 className="title" id="about-title">ABOUT US</h5>
        <h2>Dressing the Future</h2>
        <p>
        Founded on a passion for excellence in tailoring, Maverick Dresses specializes in the design and manufacture of school uniforms that stand the test of time. From fabric selection to final stitching, every uniform is produced with care, ensuring students look smart, feel comfortable, and represent their schools with pride.
        </p>

  <h3>What We Do</h3>
    <p>
      We design and manufacture school uniforms for primary and secondary
      institutions, offering bulk production, standardized sizing, and
      dependable supply solutions.
    </p>

    <h3>Our Mission</h3>
          <p>
            Our mission is to empower schools and students by providing
            high-quality uniforms through ethical manufacturing, reliable
            delivery, and consistent sizing.
          </p>

          <h3>Our Vision</h3>
          <p>
            To become a trusted leader in school uniform manufacturing, known
            for quality, integrity, and long-term partnerships with schools.
          </p>

                 <h3>Core Values</h3>
   <div className="core-values">
      <div className="value-card">
        <h4>Quality First</h4>
        <p>
          Reinforced seams and premium fabric blends designed for durability
          and daily school use.
        </p>
      </div>

      <div className="value-card">
        <h4>Ethical Production</h4>
        <p>
          Fair labor practices, safe working conditions, and responsible
          manufacturing processes.
        </p>
      </div>

      <div className="value-card">
        <h4>Reliability</h4>
        <p>
          On-time delivery, consistent quality, and dependable long-term
          partnerships with schools.
        </p>
      </div>
    </div>

    

      </div>
      
    </div>
  );
};

export default About;
