import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              DR. JAINIT
              <br />
              <span>HARSORA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Sr. Data Engineer</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Data</div>
              <div className="landing-h2-2">Engineering</div>
            </h2>
            <h2>
              <div className="landing-h2-info">AWS & Big Data</div>
              <div className="landing-h2-info-1">ETL / ML Ops</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
