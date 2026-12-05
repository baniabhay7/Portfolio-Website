import "./styles/Career.css";

const timeline = [
  {
    role: "Web Development Intern",
    company: "Cognifyz Technologies",
    period: "EXP",
    description:
      "Built responsive web interfaces with JavaScript interactivity, API integration, and form validation. Worked with Bootstrap and Sass to improve frontend usability.",
  },
  {
    role: "B.Tech CSE",
    company: "Graphic Era Hill University, Dehradun",
    period: "2022–26",
    description:
      "CGPA: 7.42 / 10. Coursework in data structures, algorithms, databases, operating systems, and software engineering.",
  },
  {
    role: "Senior Secondary (XII)",
    company: "Sadhana Inter College, Berinag",
    period: "2022",
    description: "Completed Class XII with 78%.",
  },
  {
    role: "Secondary (X)",
    company: "Sadhana Inter College, Berinag",
    period: "2020",
    description: "Completed Class X with 83%.",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My experience <span>&</span>
          <br /> education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {timeline.map((item) => (
            <div className="career-info-box" key={item.role}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.role}</h4>
                  <h5>{item.company}</h5>
                </div>
                <h3>{item.period}</h3>
              </div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
