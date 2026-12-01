
import { Link } from "react-router-dom";
import jobPosts from "../data/jobPosts";

function Home() {
  const featuredJobs = jobPosts.slice(0, 3);

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-tagline">A BETTER WAY TO FIND YOUR NEXT ROLE</p>

          <h1>
            Your next chapter starts <span>here.</span>
          </h1>

          <p>
            Discover meaningful opportunities, explore companies, and find
            the career path that moves you forward. Your next opportunity
            could be closer than you think.
          </p>

          <div className="hero-buttons">
            <Link to="/jobs" className="primary-button">
              Explore opportunities →
            </Link>

            <Link to="/about" className="secondary-button">
              Discover CareerConnect
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-card">
            <div className="visual-card-top">
              <span className="visual-card-label">CAREER OPPORTUNITIES</span>
              <span className="visual-card-status">Explore</span>
            </div>

            <h2 className="visual-card-title">Find your next role.</h2>
            <p className="visual-card-subtitle">
              A few opportunities to get you started.
            </p>

            {featuredJobs.map((job, index) => (
              <div className="visual-job" key={job.id}>
                <div className="visual-job-icon">
                  {["↗", "✳", "◎"][index]}
                </div>

                <div className="visual-job-info">
                  <strong>{job.title}</strong>
                  <span>{job.lastUpdated}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="visual-floating-note">
            Your next move matters.
            <span>Make it count.</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <p className="section-eyebrow">EXPLORE POSSIBILITIES</p>
          <h2>Different paths. One place to begin.</h2>
          <p>
            Whether you're building technical skills, creating experiences,
            or leading teams, discover opportunities across different fields.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <h3>Technology</h3>
            <p>
              Explore opportunities in software development, data, and
              emerging technologies.
            </p>
          </article>

          <article className="feature-card">
            <h3>Design & Marketing</h3>
            <p>
              Find roles where creativity, communication, and strategy
              come together.
            </p>
          </article>

          <article className="feature-card">
            <h3>Business & Management</h3>
            <p>
              Discover opportunities in leadership, project coordination,
              and customer experience.
            </p>
          </article>
        </div>
      </section>

      <section className="home-features">
        <div className="home-section-heading">
          <p className="section-eyebrow">HANDPICKED FOR EXPLORATION</p>
          <h2>Opportunities worth exploring.</h2>
          <p>
            Take a look at some of the roles currently featured on
            CareerConnect.
          </p>
        </div>

        <div className="jobs-grid">
          {featuredJobs.map((job) => (
            <article className="job-card" key={job.id}>
              <h2>{job.title}</h2>
              <p>{job.description}</p>

              <p style={{ marginTop: "15px" }}>
                <strong>{job.salary}</strong>
              </p>

              <Link
                to="/jobs"
                className="primary-button"
                style={{ marginTop: "20px" }}
              >
                View opportunity →
              </Link>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "35px" }}>
          <Link to="/jobs" className="secondary-button">
            View all opportunities
          </Link>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <p className="section-eyebrow">YOUR JOURNEY, YOUR WAY</p>
          <h2>More than finding a job.</h2>
          <p>
            CareerConnect brings opportunities and company information
            together to make exploring your next career move easier.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <h3>Discover opportunities</h3>
            <p>
              Browse available roles and understand the skills and
              qualifications they require.
            </p>
          </article>

          <article className="feature-card">
            <h3>Explore companies</h3>
            <p>
              Browse the company showcase and discover organizations
              represented in our platform.
            </p>
          </article>

          <article className="feature-card">
            <h3>Take your next step</h3>
            <p>
              Find a role that interests you and explore the available
              application information.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;
