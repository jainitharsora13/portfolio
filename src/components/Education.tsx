import React from "react";
import "./styles/Education.css";

const Education: React.FC = () => {
  return (
    <section className="education-section section-container">
      <div className="education-container">
        <h2>My Education</h2>

        <div className="education-hats">
          <div className="hat-card">
            <img src="/images/hat_doctor.png" alt="Doctorate hat" className="hat-img" />
            <div className="hat-label">Doctorate</div>
          </div>
          <div className="hat-card">
            <img src="/images/hat_master.png" alt="Masters hat" className="hat-img" />
            <div className="hat-label">Master's</div>
          </div>
        </div>

        <div className="education-info">
          <div className="education-info-box">
            <div className="education-info-in">
              <div className="education-role">
                <h4>Doctor of Education in Computer Science</h4>
                <h5>Judson University, Elgin, IL</h5>
              </div>
              <div className="education-dates">
                <span className="date-start">Graduated May 2024</span>
              </div>
            </div>
            <div className="education-desc">
              <p className="education-point">Dissertation: Innovative Learning Strategies: Enhancing Technical Skills &amp; Professional Communication in Higher Education.</p>
              <p className="education-coursework">Course Work: DW Mining, Artificial Intelligence, Machine Learning, Cyber Security, Leadership, Software Eng.</p>
            </div>
          </div>

          <div className="education-info-box">
            <div className="education-info-in">
              <div className="education-role">
                <h4>Master of Engineering in Engineering Management</h4>
                <h5>Stevens Institute of Technology, Hoboken, NJ</h5>
              </div>
              <div className="education-dates">
                <span className="date-start">Graduated Dec 2017</span>
              </div>
            </div>
            <div className="education-desc">
              <p className="education-point">Graduate Certification in Data Exploration and Visualization.</p>
              <p className="education-coursework">Course Work: Data/Knowledge Management, Data Informatics, Decision Making Via Data Analysis, Data Discovery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
