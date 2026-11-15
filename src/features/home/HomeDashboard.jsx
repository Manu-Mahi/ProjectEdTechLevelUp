// Adding imports
import { useNavigate } from "react-router-dom";
import "./HomeDashboard.css";

export default function HomeDashboard() {
  const navigate = useNavigate();

  // Main features that are available to professors
  const features = [
    {
      icon: "🔒",
      title: "Lock Assessments",
      description: "Control student access to course materials during online exams.",
      path: "/lockdown",
    },
    {
      icon: "🧠",
      title: "Adaptive Assessments",
      description: "Create and organize questions based on difficulty levels.",
      path: "/adaptiveAssessments",
    },
    {
      icon: "👥",
      title: "Sandbox",
      description: "Set up group projects, manage teams, and create grading rubrics.",
      path: "/sandbox",
    },
  ];
  
  // Upcoming exams and projects sample calendar guide
  const upcomingItems = [
    {
      month: "NOV",
      day: "16",
      title: "Biology Exam 1",
      course: "BIO 4321.01",
      type: "Exam",
    },
    {
      month: "NOV",
      day: "19",
      title: "Chemistry Exam 1",
      course: "CHEM 4321.01",
      type: "Exam",
    },
    {
      month: "NOV",
      day: "23",
      title: "Group Project Submission",
      course: "Sample group activity",
      type: "Project",
    },
  ];


  return (
    <div className="home-dashboard">
      {/* Welcome section with dashboard heading*/}
      <div className="home-header">
        <h1>Welcome to EdTech Level Up!</h1>
        <p className="home-label">PROFESSOR DASHBOARD</p>
      </div>

      {/* Introduction to the platform*/}
      <div className="home-banner">
        <div>
          <h2>Make teaching a little easier.</h2>
          <p>
            Your workspace for managing assessments and classroom activities.Set up secure exams, organize adaptive questions, and manage
            group projects, all in one place!
          </p>
        </div>
      </div>

      {/* Displaying the available teaching tools*/}
      <h2 className="home-section-title">Explore Your Tools</h2>

      <div className="home-feature-grid">
        {features.map((feature) => (
          <button
            key={feature.title}
            type="button"
            className="home-feature-card"
            onClick={() => navigate(feature.path)}
          >
            <span className="home-feature-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="home-feature-link">
              Open Feature →
            </span>
          </button>
        ))}
      </div>
      
      {/* Upcoming exams and projects simple calendar */}
      <div className="home-upcoming">
        <div className="home-upcoming-header">
          <h2>Upcoming Exams & Projects</h2>
        </div>

        <div className="home-upcoming-list">
          {upcomingItems.map((item) => (
            <div className="home-upcoming-item" key={item.title}>
              <div className="home-date-box">
                <span>{item.month}</span>
                <strong>{item.day}</strong>
              </div>

              <div className="home-upcoming-details">
                <h3>{item.title}</h3>
                <p>{item.course}</p>
              </div>

              <span className="home-upcoming-type">
                {item.type}
              </span>
            </div>
          ))}
        </div>
      </div>



    </div>
  );
}
