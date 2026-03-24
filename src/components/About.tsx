import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Sr. Data Engineer specializing in migrating and operating large-scale
          ETL/ELT pipelines on AWS. Experienced with Spark (PySpark), EMR,
          Step Functions, Lambda, and RDS performance tuning. I design
          event-driven workflows and platform automation, and I work closely
          with data science, operations, and product teams to operationalize
          analytics at scale.
        </p>
      </div>
    </div>
  );
};

export default About;
