import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Sr. Data Engineer</h4>
                <h5>Summit Human Capital, Richmond, Virginia</h5>
              </div>
              <div className="career-dates">
                <span className="date-start">March 2023 -</span>
                <span className="date-end">Current</span>
              </div>
            </div>
            <div className="career-desc">
              <p className="career-point">Migrated HER ETL/ELT from on-prem SQL/Hadoop to AWS Spark (EMR).</p>
              <p className="career-point">Built event-driven workflows with Step Functions, Lambda &amp; PySpark.</p>
              <p className="career-point">Tuned RDS and infra, improving throughput and autoscaling (~60%).</p>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Engineer</h4>
                <h5>Terazo, Richmond, Virginia</h5>
              </div>
              <div className="career-dates">
                <span className="date-start">July 2019 -</span>
                <span className="date-end">Jan 2023</span>
              </div>
            </div>
            <div className="career-desc">
              <p className="career-point">Delivered cloud omnichannel platforms (Twilio Flex, Dialogflow).</p>
              <p className="career-point">Implemented real-time Spark Streaming pipelines for vaccine monitoring.</p>
              <p className="career-point">Built data lineage &amp; governance integrations for compliance.</p>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Engineer / Systems Engineer</h4>
                <h5>Capital One, Richmond, Virginia (via Pro-Tek Consulting)</h5>
              </div>
              <div className="career-dates">
                <span className="date-start">March 2018 -</span>
                <span className="date-end">July 2019</span>
              </div>
            </div>
            <div className="career-desc">
              <p className="career-point">Developed Spark applications in Python &amp; Scala for archive migration.</p>
              <p className="career-point">Migrated 500k+ files from legacy systems to cloud analyst workstations (AWS).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
